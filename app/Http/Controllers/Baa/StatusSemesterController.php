<?php

namespace App\Http\Controllers\Baa;

use App\Http\Controllers\Controller;
use App\Models\MasterData\Mahasiswa\Mahasiswa;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class StatusSemesterController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:baa.status-semester.index', only: ['index']),
            new Middleware('permission:baa.status-semester.create', only: ['create', 'store']),
            new Middleware('permission:baa.status-semester.update', only: ['edit', 'update']),
            new Middleware('permission:baa.status-semester.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        // Master data for filters
        $kampus = getKampus();
        $prodi = getProdi();
        $tahunAkademik = getTahunAkademik();
        $statusMahasiswa = getStatusMahasiswa();
        $fakultas = getFakultas();

        $perPage = (int) $request->input('per_page', 10);

        // Mahasiswa data with filters (server-side filtering)
        $mahasiswa = Mahasiswa::with(['biodata', 'prodi', 'program'])
            ->where('kampus_id', $request->kampus_id)
            ->where('prodi_id', $request->prodi_id)
            ->where('tahun_id', $request->tahun_akademik_id)
            ->where('fakultas_id', $request->fakultas_id)
            ->when($request->get('search'), function ($q, $v) {
                $q->where(function ($sub) use ($v) {
                    $sub->where('nim', 'like', "%{$v}%")
                        ->orWhere('nama', 'like', "%{$v}%");
                });
            })
            ->paginate($perPage)
            ->withQueryString();

        return inertia('baa/status-semester/index', [
            'title' => 'Status Semester',
            'description' => 'Kelola data status semester mahasiswa',
            'kampus' => $kampus,
            'prodi' => $prodi,
            'tahun_akademik' => $tahunAkademik,
            'status_mahasiswa' => $statusMahasiswa,
            'setup_fakultas' => $fakultas,
            'mahasiswa' => $mahasiswa,
        ]);
    }

    public function saveAll(Request $request)
    {
        $validated = $request->validate([
            'items' => ['required', 'array', 'min:1'],
            'items.*.mahasiswa_id' => ['required', 'integer', 'exists:m_mahasiswa,id'],
            'items.*.status' => ['required', 'string'],
        ]);

        foreach ($validated['items'] as $item) {
            Mahasiswa::where('id', $item['mahasiswa_id'])->update(['status_mahasiswa_id' => $item['status']]);
        }

        return back()->with('success', 'Status mahasiswa berhasil disimpan.');
    }

    public function rekap(Request $request)
    {
        // gunakan filter yang sama dengan index untuk konsistensi
        $kampus = getKampus();
        $prodi = getProdi();
        $tahunAkademik = getTahunAkademik();

        $mahasiswa = Mahasiswa::with(['biodata', 'prodi', 'program'])
            ->when($request->get('kampus_id'), fn ($q, $v) => $q->where('kampus_id', $v))
            ->when($request->get('prodi_id'), fn ($q, $v) => $q->where('prodi_id', $v))
            ->when($request->get('tahun_akademik_id'), fn ($q, $v) => $q->where('tahun_id', $v))
            ->get();

        return inertia('baa/status-semester/rekap', [
            'title' => 'Rekap Status Semester',
            'kampus' => $kampus,
            'prodi' => $prodi,
            'tahun_akademik' => $tahunAkademik,
            'mahasiswa' => $mahasiswa,
            'filters' => $request->only(['kampus_id', 'prodi_id', 'tahun_akademik_id']),
        ]);
    }
}
