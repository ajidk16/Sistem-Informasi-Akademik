<?php

namespace App\Http\Controllers\Prodi\KegiatanAkademik;

use App\Http\Controllers\Controller;
use App\Http\Requests\Prodi\KegiatanAkademik\SetupMataUjiRequest;
use App\Repositories\Prodi\KegiatanAkademik\KegiatanRepository;
use App\Repositories\Prodi\KegiatanAkademik\SetupMataUjiRepository;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\DB;

class SetupMataUjiController extends Controller implements HasMiddleware
{
    protected $setupMataUjiRepository;

    protected $kegiatanRepository;

    public static function middleware()
    {
        return [
            new Middleware('permission:prodi.kegiatan-akademik.setup-mata-uji.index', only: ['index']),
            new Middleware('permission:prodi.kegiatan-akademik.setup-mata-uji.create', only: ['create', 'store']),
            new Middleware('permission:prodi.kegiatan-akademik.setup-mata-uji.update', only: ['edit', 'update']),
            new Middleware('permission:prodi.kegiatan-akademik.setup-mata-uji.delete', only: ['destroy']),
        ];
    }

    public function __construct(SetupMataUjiRepository $setupMataUjiRepository, KegiatanRepository $kegiatanRepository)
    {
        $this->setupMataUjiRepository = $setupMataUjiRepository;
        $this->kegiatanRepository = $kegiatanRepository;
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);
        $tahun_akademik_id = $request->input('tahun_akademik');
        $kampus_id = $request->input('kampus_id');
        $kegiatan_id = $request->input('kegiatan_id');

        $data = $this->setupMataUjiRepository->getSetupMataUji(
            $currentPage,
            $perPage,
            $kampus_id,
            $kegiatan_id
        );

        $filter_kegiatan = $this->kegiatanRepository->getKegiatan($currentPage, $perPage, $tahun_akademik_id);

        return inertia('prodi/kegiatan-akademik/setup-mata-uji/index', [
            'setup_mata_uji' => $data,
            'filter_kegiatan' => $filter_kegiatan,
            'current_page' => $currentPage,
            'per_page' => $perPage,
        ]);
    }

    public function store(SetupMataUjiRequest $request)
    {
        $validatedData = $request->validated();

        DB::beginTransaction();
        try {
            $this->setupMataUjiRepository->createSetupMataUji($validatedData);
            DB::commit();

            return back();
        } catch (\Exception $e) {
            DB::rollBack();

            return back()->withErrors(['error' => 'Terjadi kesalahan saat menyimpan data.']);
        }
    }

    public function update(SetupMataUjiRequest $request, $id)
    {
        $validatedData = $request->validated();

        DB::beginTransaction();
        try {
            $this->setupMataUjiRepository->updateSetupMataUji($id, $validatedData);
            DB::commit();

            return back();
        } catch (\Exception $e) {
            DB::rollBack();

            return back()->withErrors(['error' => 'Terjadi kesalahan saat memperbarui data.']);
        }
    }
}
