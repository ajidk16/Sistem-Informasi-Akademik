<?php

namespace App\Http\Controllers\Dosen;

use App\Http\Controllers\Controller;
use App\Models\Prodi\JadwalKuliah;
use App\Repositories\Prodi\JadwalKuliahRepository;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Auth;

class PenilaianController extends Controller implements HasMiddleware
{

    protected $jadwalKuliahRepository;

    public static function middleware()
    {
        return [
            new Middleware('permission:dosen.penilaian.index', only: ['index']),
            new Middleware('permission:dosen.penilaian.update', only: ['edit', 'update']),
            new Middleware('permission:dosen.penilaian.create', only: ['create', 'store']),
        ];
    }

    public function __construct(JadwalKuliahRepository $jadwalKuliahRepository)
    {
        $this->jadwalKuliahRepository = $jadwalKuliahRepository;
    }

    public function index(Request $request)
    {
        $jadwalKuliah = JadwalKuliah::query()
            ->where('tahun_akademik_id', $request->tahun_akademik_id)
            ->where('prodi_id', $request->prodi_id)
            ->where('fakultas_id', $request->fakultas_id)
            ->where('kampus_id', $request->kampus_id)
            ->with(['ruang', 'dosen.userRoles', 'matakuliah.masterMk', 'kelas', 'program', 'hari']);


        $user = Auth::user();

        if ($user->role_name === 'DOSEN') {
            $jadwalKuliah->where('dosen_id', $user->id);
        }

        $jadwalKuliah = $jadwalKuliah->paginate($request->input('per_page', 10), ['*'], 'page', $request->input('page', 1));

        return inertia('dosen/penilaian/index', [
            'tahun_id' => getTahunAkademik(),
            'fakultas_id' => getFakultas(),
            'kampus_id' => getKampus(),
            'prodi_id' => getProdi(),
            'jadwal_kuliah' => $jadwalKuliah,
        ]);
    }

    public function edit(Request $request, $id)
    {
        if (! $id) {
            return redirect()->back()->with('error', 'Penilaian not found');
        }

        $id = decode($id);

        $detailJadwalKuliah = $this->jadwalKuliahRepository->findMengajarDosen($id);

        $dataKrs = $this->jadwalKuliahRepository->getTrxKrs($request->page, $request->per_page, [
            'jadwal_id' => $id,
        ]);


        return inertia('dosen/penilaian/edit', [
            'tahun_id' => getTahunAkademik(),
            'fakultas_id' => getFakultas(),
            'kampus_id' => getKampus(),
            'prodi_id' => getProdi(),
            'jadwal_id' => $id,
            'detail_jadwal_kuliah' => $detailJadwalKuliah,
            'data_krs' => $dataKrs,
        ]);
    }
}
