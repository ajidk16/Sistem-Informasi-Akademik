<?php

namespace App\Http\Controllers\Prodi\KegiatanAkademik;

use App\Http\Controllers\Controller;
use App\Http\Requests\Prodi\KegiatanAkademik\PresensiRequest;
use App\Models\Prodi\KegiatanAkademik\Presensi;
use App\Models\Prodi\KegiatanAkademik\ProdiKelompok;
use App\Repositories\Prodi\KegiatanAkademik\PresensiRepository;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class PresensiController extends Controller implements HasMiddleware
{
    protected $PresensiRepository;

    public static function middleware()
    {
        return [
            new Middleware('permission:prodi.kegiatan-akademik.presensi.index', only: ['index']),
            new Middleware('permission:prodi.kegiatan-akademik.presensi.show', only: ['show']),
            new Middleware('permission:prodi.kegiatan-akademik.presensi.create', only: ['create', 'store']),
            new Middleware('permission:prodi.kegiatan-akademik.presensi.update', only: ['edit', 'update']),
            new Middleware('permission:prodi.kegiatan-akademik.presensi.destroy', only: ['destroy']),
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

        $data = $this->PresensiRepository->getPresensi($currentPage, $perPage, $request->kelompok_id);

        $tahun_id = getTahunAkademik();
        $kampus_id = getKampus();

        return inertia('prodi/kegiatan-akademik/presensi/index', [
            'presensi' => $data,
            'current_page' => $currentPage,
            'per_page' => $perPage,
            'tahun_id' => $tahun_id,
            'kampus_id' => $kampus_id,
        ]);
    }

    public function store(PresensiRequest $request)
    {

        $validatedData = $request->validated();
        $this->PresensiRepository->createPresensi($validatedData);

        return back();
    }

    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'kegiatan_kelompok_id' => 'required|exists:m_prodi_kegiatan_kelompok,id',
            'nama' => 'required|string|max:255',
            'sebagai' => 'required|string|max:255',
            'hadir' => 'boolean',
        ]);
        $kelompok = ProdiKelompok::findOrFail($validated['kegiatan_kelompok_id']);
        $presensi = Presensi::find($id);
        if ($presensi->nomor_sertifikat) {

            $validated['nomor_sertifikat'] = $presensi->nomor_sertifikat;
        } else {
            $validated['nomor_sertifikat'] = sertifikatKegiatanAkademik(date('Y'), $validated['kegiatan_kelompok_id'], $kelompok->kegiatan_id);
        }
        $validatedData = $validated;

        $this->PresensiRepository->updatePresensi($id, $validatedData);

        return back();
    }
}
