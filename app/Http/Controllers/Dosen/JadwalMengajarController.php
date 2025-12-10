<?php

namespace App\Http\Controllers\Dosen;

use App\Http\Controllers\Controller;
use App\Http\Requests\Prodi\JadwalKuliahRequest;
use App\Models\Baa\Kelas;
use App\Models\MasterData\Fakultas;
use App\Models\MasterData\KaBaa\TahunAkademik;
use App\Models\MasterData\Kampus;
use App\Models\MasterData\Matakuliah\Kurikulum;
use App\Models\MasterData\Matakuliah\Matakuliah;
use App\Models\MasterData\Prodi;
use App\Models\MasterData\Program;
use App\Models\MasterData\Referensi\Hari;
use App\Models\MasterData\Referensi\LingkupKelas;
use App\Models\MasterData\Referensi\ModeKuliah;
use App\Models\MasterData\Ruang;
use App\Models\Prodi\JadwalKuliah;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cache;

class JadwalMengajarController extends Controller implements HasMiddleware
{
    private const CACHE_TTL = 300; // 5 minutes

    public static function middleware(): array
    {
        return [
            new Middleware('permission:dosen.jadwal-mengajar.index', only: ['index']),
            new Middleware('permission:dosen.jadwal-mengajar.create', only: ['create', 'show']),
            new Middleware('permission:dosen.jadwal-mengajar.update', only: ['update', 'edit']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);
        $user = Auth::user();

        $dosenId = $user->role_name === 'DOSEN' ? $user->id : $request->input('dosen_id');

        $jadwalKuliah = JadwalKuliah::query()
            ->where('dosen_id', $dosenId)
            ->where('tahun_akademik_id', $request->tahun_id)
            ->with([
                'ruang:id,nama',
                'dosen:id,username,name',
                'dosen.userRoles:id,name',
                'matakuliah:id,singkatan',
                'matakuliah.masterMk:id,nama',
                'kelas:id,nama',
                'program:id,nama',
                'hari:id,nama'
            ])
            ->paginate($perPage, ['*'], 'page', $currentPage);

        return inertia('dosen/jadwal-mengajar/index', [
            'jadwalKuliah' => $jadwalKuliah,
            'tahun_id' => $this->getTahunAkademik(),
            'dosen' => $this->getDosenList(),
            'user' => $user,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function create(Request $request)
    {
        return inertia('dosen/jadwal-mengajar/create', $this->getFormData());
    }

    public function store(JadwalKuliahRequest $request)
    {
        $validated = $request->validated();
        $this->processMatakuliahData($validated);
        $this->processDateRanges($validated);

        JadwalKuliah::create($validated);

        return back();
    }

    public function edit(string $id)
    {
        $decodedId = decode($id);
        $jadwal = JadwalKuliah::findOrFail($decodedId);

        return inertia('dosen/jadwal-mengajar/edit', array_merge(
            $this->getFormData(),
            ['jadwalKuliah' => $jadwal]
        ));
    }

    public function update(JadwalKuliahRequest $request, string $id)
    {
        $validated = $request->validated();
        $this->processMatakuliahData($validated);
        $this->processDateRanges($validated);

        $jadwal = JadwalKuliah::findOrFail(decode($id));
        $jadwal->update($validated);

        return back();
    }

    private function processMatakuliahData(array &$validated): void
    {
        if (!isset($validated['matakuliah_id'])) {
            return;
        }

        $matakuliah = Matakuliah::with(['masterMk:id,kode,nama'])
            ->select('id', 'master_mk_id')
            ->find($validated['matakuliah_id']);

        $validated['mk_kode'] = $matakuliah?->masterMk?->kode ?? '';
        $validated['nama'] = $matakuliah?->masterMk?->nama ?? '';
    }

    private function processDateRanges(array &$validated): void
    {
        $dateRangeFields = ['tanggal', 'tanggal_uts', 'tanggal_uas'];

        foreach ($dateRangeFields as $field) {
            if (isset($validated[$field]) && is_array($validated[$field])) {
                $validated[$field . '_mulai'] = $validated[$field]['from'] ?? null;
                $validated[$field . '_selesai'] = $validated[$field]['to'] ?? null;
            } else {
                $validated[$field . '_mulai'] = null;
                $validated[$field . '_selesai'] = null;
            }
            unset($validated[$field]);
        }
    }

    private function getFormData(): array
    {
        return [
            'user' => Auth::user(),
            'tahun_id' => $this->getTahunAkademik(),
            'dosen' => $this->getDosenList(),
            'kurikulum' => $this->getCachedData(
                'kurikulum',
                fn() =>
                Kurikulum::select('id', 'nama')->get()
            ),
            'prodi' => $this->getCachedData(
                'prodi',
                fn() =>
                Prodi::select('id', 'kode_prodi', 'nama_prodi')->get()
            ),
            'fakultas' => $this->getCachedData(
                'fakultas',
                fn() =>
                Fakultas::select('id', 'nama_fakultas')->get()
            ),
            'program' => $this->getCachedData(
                'program',
                fn() =>
                Program::select('id', 'nama')->get()
            ),
            'kampus' => $this->getCachedData(
                'kampus',
                fn() =>
                Kampus::select('id', 'nama')->get()
            ),
            'kelas' => $this->getCachedData(
                'kelas',
                fn() =>
                Kelas::select('id', 'nama')->get()
            ),
            'matkul' => $this->getCachedData(
                'matkul',
                fn() =>
                Matakuliah::with(['masterMk:id,nama'])
                    ->select('id', 'singkatan', 'master_mk_id')
                    ->get()
            ),
            'lingkup_kelas' => $this->getCachedData(
                'lingkup_kelas',
                fn() =>
                LingkupKelas::select('id', 'nama')->get()
            ),
            'mode_kuliah' => $this->getCachedData(
                'mode_kuliah',
                fn() =>
                ModeKuliah::select('id', 'nama')->get()
            ),
            'hari' => $this->getCachedData(
                'hari',
                fn() =>
                Hari::select('id', 'nama')->get()
            ),
            'ruang' => $this->getCachedData(
                'ruang',
                fn() =>
                Ruang::select('id', 'nama')->get()
            ),
        ];
    }

    private function getCachedData(string $key, callable $callback)
    {
        return Cache::remember(
            "form_data_{$key}",
            now()->addSeconds(self::CACHE_TTL),
            $callback
        );
    }

    private function getTahunAkademik()
    {
        return $this->getCachedData(
            'tahun_akademik',
            fn() =>
            TahunAkademik::select('id', 'nama_tahun_akademik')->get()
        );
    }

    private function getDosenList()
    {
        return $this->getCachedData(
            'dosen_list',
            fn() =>
            User::whereRelation('userRoles', 'name', 'DOSEN')
                ->select('id', 'username', 'name')
                ->get()
        );
    }
}
