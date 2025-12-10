<?php

namespace App\Http\Controllers\Prodi;

use App\Http\Controllers\Controller;
use App\Models\Prodi\JadwalKuliah;
use App\Models\Trx\Krs;
use App\Repositories\Prodi\JadwalKuliahRepository;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\DB;

class PenilaianController extends Controller implements HasMiddleware
{
    protected $jadwalKuliahRepository;

    public static function middleware()
    {
        return [
            new Middleware('permission:prodi.penilaian.index', only: ['index']),
            new Middleware('permission:prodi.penilaian.update', only: ['edit', 'update']),
            new Middleware('permission:prodi.penilaian.create', only: ['create', 'store']),
        ];
    }

    public function __construct(JadwalKuliahRepository $jadwalKuliahRepository)
    {
        $this->jadwalKuliahRepository = $jadwalKuliahRepository;
    }

    public function index(Request $request): \Inertia\Response
    {
        $jadwalKuliah = $this->jadwalKuliahRepository->getJadwalKuliah(
            $request->input('page', 1),
            $request->input('per_page', 10),
            $request->all()
        );

        return inertia('prodi/penilaian/index', [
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



        return inertia('prodi/penilaian/edit', [
            'id' => $id,
            'tahun_id' => getTahunAkademik(),
            'fakultas_id' => getFakultas(),
            'kampus_id' => getKampus(),
            'prodi_id' => getProdi(),
            'detail_jadwal_kuliah' => $detailJadwalKuliah,
            'data_krs' => $dataKrs,
        ]);
    }

    public function updateBobotPenilaian(Request $request, $id, JadwalKuliah $jadwalKuliah)
    {
        $validatedData = $request->validate([
            'presensi' => ['integer', 'min:0', 'max:100'],
            'tugas_mandiri' => ['integer', 'min:0', 'max:100'],
            'tugas1' => ['integer', 'min:0', 'max:100'],
            'tugas2' => ['integer', 'min:0', 'max:100'],
            'tugas3' => ['integer', 'min:0', 'max:100'],
            'tugas4' => ['integer', 'min:0', 'max:100'],
            'tugas5' => ['integer', 'min:0', 'max:100'],
            'uts' => ['integer', 'min:0', 'max:100'],
            'uas' => ['integer', 'min:0', 'max:100'],
            'total' => ['integer', 'min:0', 'max:100'],
        ]);

        $jadwalKuliah->where('id', decode($id))->update(
            collect($validatedData)->except('total')->toArray()
        );
    }


    public function updateKrs(Request $request, $id, Krs $krs)
    {
        $validatedData = $request->all();

        // dd($validatedData, $id, 'masuk dulu');


        // dd($validatedData['data'], $id, 'masuk update krs');

        foreach ($validatedData['data'] as $item) {
            $krs->where('id', $item['id'])->update(
                collect($item)->except('id')->toArray()
            );
        }
    }

    public function getGradeNilai(Request $request)
    {

        $response = DB::table('m_matkul_nilai')
            ->where('nilai_min', '<=', $request->nilai)
            ->where('nilai_max', '>=', $request->nilai)
            ->first();

        $data = $response === null ? null : $response->nilai;

        // dd($data, 'data grade nilai');


        return response()->json([
            'data' => $data,
        ]);
    }
}
