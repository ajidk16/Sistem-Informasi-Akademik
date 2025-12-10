<?php

namespace App\Http\Controllers\Prodi;

use App\Http\Controllers\Controller;
use App\Http\Requests\Prodi\JadwalMengajarRequest;
use App\Models\Prodi\JadwalMengajar;
use App\Models\Trx\Krs;
use App\Models\Trx\PresensiMahasiswa;
use App\Repositories\Prodi\JadwalKuliahRepository;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class PresensiMengajarDosenController extends Controller implements HasMiddleware
{
    protected $jadwalKuliahRepository;

    public static function middleware()
    {
        return [
            new Middleware('permission:prodi.presensi-mengajar-dosen.index', only: ['index']),
            new Middleware('permission:prodi.presensi-mengajar-dosen.update', only: ['edit', 'update']),
            new Middleware('permission:prodi.presensi-mengajar-dosen.create', only: ['create', 'store']),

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

        $filters = $request->only(['tahun_akademik_id', 'prodi_id', 'fakultas_id', 'kampus_id']);

        $mengajarDosen = $this->jadwalKuliahRepository->filterMengajarDosen($request->page, $request->per_page, $filters);

        return inertia('prodi/presensi-mengajar-dosen/index', [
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
        $mengajarDosen = $this->jadwalKuliahRepository->findMengajarDosen($id);
        $jadwalMengajar = $this->jadwalKuliahRepository->filterJadwalMengajar($id);

        return inertia('prodi/presensi-mengajar-dosen/edit', [
            'id' => $id,
            'mengajar_dosen' => $mengajarDosen,
            'dosen' => getDosen(),
            'jadwal_mengajar' => $jadwalMengajar,
        ]);
    }

    public function store(JadwalMengajarRequest $request)
    {
        $validated = $request->validated();

        $validated['token'] = random6Code();


        JadwalMengajar::create($validated);

        return back();
    }

    public function update(JadwalMengajarRequest $request, $id)
    {
        // dd($request->all());
        $validated = $request->validated();
        $validated['token'] = random6Code();
        $validated['qrcode'] = null;

        $jadwal = JadwalMengajar::findOrFail($id);
        $jadwal->update($validated);

        return back();
    }

    public function updateQrCode($id)
    {
        $jadwal = JadwalMengajar::findOrFail($id);
        $jadwal->update(['qrcode' => random6Code()]);

        return response()->json([
            'status' => 'success',
            'qrcode' => $jadwal->qrcode,
        ]);
    }

    public function removeQrCode($id)
    {
        $jadwal = JadwalMengajar::findOrFail($id);
        $jadwal->update(['qrcode' => null]);

        return response()->json([
            'status' => 'success',
        ]);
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

        // return $dataKrs;

        $krs = Krs::with(['khs', 'dosen', 'jadwal', 'mk', 'mahasiswa', 'presensiMahasiswa'])->whereRelation('presensiMahasiswa', 'jadwal_mengajar_id', $id_daftar_hadir);

        // dd($krs);

        $jenisPresensi = $this->jadwalKuliahRepository->getJenisPresensi();


        return inertia('prodi/presensi-mengajar-dosen/daftar-hadir/index', [
            'detail_jadwal_kuliah' => $detailJadwalKuliah,
            'detail_jadwal_mengajar' => $detailJadwalMengajar,
            'data_krs' => $dataKrs,
            'jenis_presensi' => $jenisPresensi,
        ]);
    }

    public function updateDaftarHadir(Request $request, $id, $id_daftar_hadir)
    {
        $id = decode($id);
        // $idDaftarHadir = decode($id_daftar_hadir);

        $data = $request->all();

        // dd($data);

        PresensiMahasiswa::updateOrCreate(
            [
                'krs_id' => $data['krs_id'],
                'jadwal_kuliah_id' => $data['jadwal_kuliah_id'],
                'jadwal_mengajar_id' => $data['jadwal_mengajar_id'],
                'mahasiswa_id' => $data['mahasiswa_id']
            ],
            $data
        );

        return back();
    }

    public function bulkUpdateDaftarHadir(Request $request, $id)
    {
        $id = decode($id);
        $updateAllData = $this->jadwalKuliahRepository->getTrxKrs($request->page, $request->per_page, [
            'jadwal_id' => $id,
        ]);

        $updateAllData->each(function ($item) use ($request) {
            $data = $request->all();
            $data['krs_id'] = $item->id;
            $data['jadwal_kuliah_id'] = $request->jadwal_kuliah_id;
            $data['jadwal_mengajar_id'] = $request->jadwal_mengajar_id;
            $data['mahasiswa_id'] = $item->mahasiswa_id;
            $data['jenis_presensi_id'] = $request->jenis_presensi_id;
            $data['tanggal'] = $request->tanggal;
            $data['jam'] = $request->jam;

            PresensiMahasiswa::updateOrCreate(
                [
                    'krs_id' => $data['krs_id'],
                    'jadwal_kuliah_id' => $data['jadwal_kuliah_id'],
                    'jadwal_mengajar_id' => $data['jadwal_mengajar_id'],
                    'mahasiswa_id' => $data['mahasiswa_id']
                ],
                $data
            );
        });
    }
}
