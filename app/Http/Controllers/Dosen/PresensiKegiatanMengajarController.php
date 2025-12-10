<?php

namespace App\Http\Controllers\Dosen;

use App\Http\Controllers\Controller;
use App\Http\Requests\Prodi\JadwalMengajarRequest;
use App\Models\Prodi\JadwalKuliah;
use App\Models\Prodi\JadwalMengajar;
use App\Models\Trx\Krs;
use App\Models\Trx\PresensiMahasiswa;
use App\Repositories\Prodi\JadwalKuliahRepository;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Auth;

class PresensiKegiatanMengajarController extends Controller implements HasMiddleware
{
    protected $jadwalKuliahRepository;

    public static function middleware()
    {
        return [
            new Middleware('permission:dosen.presensi-kegiatan-mengajar.index', only: ['index']),
            new Middleware('permission:dosen.presensi-kegiatan-mengajar.create', only: ['create', 'store']),
            new Middleware('permission:dosen.presensi-kegiatan-mengajar.update', only: ['update', 'edit']),
        ];
    }

    public function __construct(JadwalKuliahRepository $jadwalKuliahRepository)
    {
        $this->jadwalKuliahRepository = $jadwalKuliahRepository;
    }

    public function index(Request $request)
    {
        $tahunId = getTahunAkademik();
        $fakultasId = getFakultas();
        $kampusId = getKampus();
        $prodiId = getProdi();

        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);
        $user = Auth::user();

        $mengajarDosen = JadwalKuliah::query()
            ->where('tahun_akademik_id', $request->tahun_akademik_id)
            ->where('prodi_id', $request->prodi_id)
            ->where('fakultas_id', $request->fakultas_id)
            ->where('kampus_id', $request->kampus_id)
            ->with([
                'ruang:id,nama',
                'dosen:id,username,name',
                'dosen.userRoles:id,name',
                'matakuliah:id,singkatan',
                'matakuliah.masterMk:id,nama',
                'kelas:id,nama',
                'program:id,nama',
                'hari:id,nama'
            ]);


        if ($user->role_name === 'DOSEN') {
            $mengajarDosen->where('dosen_id', $user->id);
        }

        $mengajarDosen = $mengajarDosen->paginate($perPage, ['*'], 'page', $currentPage);



        return inertia('dosen/presensi-kegiatan-mengajar/index', [
            'mengajar_dosen' => $mengajarDosen,
            'tahun_id' => $tahunId,
            'fakultas_id' => $fakultasId,
            'kampus_id' => $kampusId,
            'prodi_id' => $prodiId,
        ]);
    }

    public function edit($id)
    {
        $id = decode($id);
        $user = Auth::user();
        $mengajarDosen = JadwalKuliah::with(['dosen.userRoles', 'matakuliah.masterMk', 'tahunAkademik', 'kelas', 'program', 'prodi'])
            ->findOrFail($id);
        $jadwalMengajar = JadwalMengajar::with('dosen', 'tahunAkademik', 'jadwalKuliah')->where('jadwal_kuliah_id', $id)->get();

        return inertia('dosen/presensi-kegiatan-mengajar/edit', [
            'id' => $id,
            'mengajar_dosen' => $mengajarDosen,
            'dosen' => getDosen(),
            'jadwal_mengajar' => $jadwalMengajar,
            'user' => $user,
        ]);
    }

    public function store(JadwalMengajarRequest $request)
    {
        $data = $request->validated();
        $data['token'] = random6Code();

        JadwalMengajar::create($data);

        return back();
    }

    public function update(JadwalMengajarRequest $request, $id)
    {
        $data = $request->validated();
        $data['token'] = random6Code();

        JadwalMengajar::where('id', $id)->update($data);

        return back();
    }

    public function daftarHadir(Request $request, $id, $id_daftar_hadir)
    {
        $id = decode($id);
        $id_daftar_hadir = decode($id_daftar_hadir);

        $detailJadwalKuliah = $this->jadwalKuliahRepository->findMengajarDosen($id);
        $detailJadwalMengajar = $this->jadwalKuliahRepository->jadwalMengajarById($id_daftar_hadir);

        $dataKrs = $this->jadwalKuliahRepository->getTrxKrs($request->page, $request->per_page, [
            'jadwal_id' => $id,
        ]);


        foreach ($dataKrs as $item) {
            $presensiMahasiswa = PresensiMahasiswa::where([
                'jadwal_mengajar_id' => $id_daftar_hadir,
                'mahasiswa_id' => $item->mahasiswa_id,
            ])->first();
            $item->jenis_presensi_id = $presensiMahasiswa?->jenis_presensi_id;
        }

        $jenisPresensi = $this->jadwalKuliahRepository->getJenisPresensi();

        return inertia('dosen/presensi-kegiatan-mengajar/daftar-hadir/index', [
            'id' => $id,
            'detail_jadwal_kuliah' => $detailJadwalKuliah,
            'detail_jadwal_mengajar' => $detailJadwalMengajar,
            'data_krs' => $dataKrs,
            'jenis_presensi' => $jenisPresensi,
        ]);
    }
}
