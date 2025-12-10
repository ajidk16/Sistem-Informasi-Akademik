<?php

namespace App\Http\Controllers\MasterData\Referensi;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\Referensi\JurusanSekolahRequest;
use App\Repositories\MasterData\Referensi\JurusanSekolahRepository;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class JurusanSekolahController extends Controller implements HasMiddleware
{
    protected $jurusanSekolahRepository;

    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.referensi.jurusan-sekolah.index', only: ['index']),
            new Middleware('permission:master-data.referensi.jurusan-sekolah.create', only: ['create', 'store']),
            new Middleware('permission:master-data.referensi.jurusan-sekolah.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.referensi.jurusan-sekolah.delete', only: ['destroy']),
        ];
    }

    public function __construct(JurusanSekolahRepository $jurusanSekolahRepository)
    {
        $this->jurusanSekolahRepository = $jurusanSekolahRepository;
    }

    public function index()
    {

        $currentPage = request()->input('page', 1);
        $perPage = request()->input('per_page', 10);

        $jurusanSekolah = $this->jurusanSekolahRepository->index($currentPage, $perPage);

        return inertia('master-data/referensi/jurusan-sekolah/index', [
            'jurusanSekolah' => $jurusanSekolah,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function store(JurusanSekolahRequest $request)
    {
        $data = $request->validated();

        $data['created_by'] = auth()->id();

        $this->jurusanSekolahRepository->store($data);

        return back();
    }

    public function update(JurusanSekolahRequest $request, $id)
    {
        $data = $request->validated();

        $data['updated_by'] = auth()->id();

        $jurusanSekolah = $this->jurusanSekolahRepository->update($data, $id);

        return back();
    }
}
