<?php

namespace App\Http\Controllers\Prodi\KegiatanAkademik;

use App\Http\Controllers\Controller;
use App\Repositories\Prodi\KegiatanAkademik\PresensiRepository;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class ProdiSertifikatController extends Controller implements HasMiddleware
{
    protected $PresensiRepository;

    public static function middleware()
    {
        return [
            new Middleware('permission:prodi.kegiatan-akademik.sertifikat.index', only: ['index']),
            new Middleware('permission:prodi.kegiatan-akademik.sertifikat.create', only: ['create', 'store']),
            new Middleware('permission:prodi.kegiatan-akademik.sertifikat.update', only: ['edit', 'update']),

        ];
    }

    public function __construct(PresensiRepository $PresensiRepository)
    {
        $this->PresensiRepository = $PresensiRepository;
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);
        $kegiatanId = $request->input('kelompok_id', null);

        $data = $this->PresensiRepository->listHadir($currentPage, $perPage, $kegiatanId);

        $tahun_id = getTahunAkademik();
        $kampus_id = getKampus();

        return inertia('prodi/kegiatan-akademik/sertifikat/index', [
            'presensi' => $data,
            'current_page' => $currentPage,
            'per_page' => $perPage,
            'tahun_id' => $tahun_id,
            'kampus_id' => $kampus_id,
        ]);
    }

    public function store(Request $request)
    {
        try {
            dd('masuk dulu', $request->all());
        } catch (\Exception $e) {
            return redirect()->back()->with('error', 'Terjadi kesalahan saat menggenerate sertifikat: ' . $e->getMessage());
        }
    }
}
