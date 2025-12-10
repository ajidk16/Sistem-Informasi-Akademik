<?php

namespace App\Http\Controllers\Prodi\KegiatanAkademik;

use App\Http\Controllers\Controller;
use App\Http\Requests\Prodi\KegiatanAkademik\JenisAktivitasRequest;
use App\Repositories\Prodi\KegiatanAkademik\JenisAktivitasRepository;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class JenisAktivitasController extends Controller implements HasMiddleware
{
    protected $repository;

    public static function middleware()
    {
        return [
            new Middleware('permission:prodi.kegiatan-akademik.jenis-aktivitas.index', only: ['index']),
            new Middleware('permission:prodi.kegiatan-akademik.jenis-aktivitas.create', only: ['create', 'store']),
            new Middleware('permission:prodi.kegiatan-akademik.jenis-aktivitas.update', only: ['edit', 'update']),
            new Middleware('permission:prodi.kegiatan-akademik.jenis-aktivitas.delete', only: ['destroy']),
        ];
    }

    public function __construct(JenisAktivitasRepository $repository)
    {
        $this->repository = $repository;
    }

    public function index()
    {

        $currentPage = request()->input('page', 1);
        $perPage = request()->input('per_page', 10);

        $data = $this->repository->getJenisAktivitas();

        // dd($data);

        return inertia('prodi/kegiatan-akademik/jenis-aktivitas/index', [
            'setup_aktivitas' => $data,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function store(JenisAktivitasRequest $request)
    {
        $data = $request->validated();
        $this->repository->createJenisAktivitas($data);

        return back();
    }

    public function update(JenisAktivitasRequest $request, $id)
    {
        $data = $request->validated();
        $this->repository->updateJenisAktivitas($id, $data);

        return back();
    }

    public function destroy($id)
    {
        $this->repository->deleteJenisAktivitas($id);

        return back()->with('success', 'Jenis Aktivitas berhasil dihapus.');
    }
}
