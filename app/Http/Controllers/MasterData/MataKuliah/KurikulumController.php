<?php

namespace App\Http\Controllers\MasterData\MataKuliah;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\Matakuliah\KurikulumRequest;
use App\Models\MasterData\KaBaa\TahunAkademik;
use App\Models\MasterData\Matakuliah\Kurikulum;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class KurikulumController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.matakuliah.kurikulum.index', only: ['index']),
            new Middleware('permission:master-data.matakuliah.kurikulum.create', only: ['create', 'store']),
            new Middleware('permission:master-data.matakuliah.kurikulum.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.matakuliah.kurikulum.delete', only: ['destroy']),
        ];
    }

    // Define other methods as needed
    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);
        $kurikulum = Kurikulum::search()
            ->latest()
            ->where('prodi_id',request('prodi_id'))
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();
        $tahunAkademik = TahunAkademik::active()->get();

        return inertia('master-data/matakuliah/kurikulum/index', [
            'kurikulum' => $kurikulum,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
            'prodi' => getProdi(),
            'tahunAkademik' => $tahunAkademik,
        ]);
    }

    public function store(KurikulumRequest $request)
    {
        $data = $request->validated();
        $data['created_by'] = auth()->user()->id;
        $kurikulum = Kurikulum::create($data);

        return back();
    }

    public function update(KurikulumRequest $request, Kurikulum $kurikulum)
    {
        $data = $request->validated();
        $data['updated_by'] = auth()->user()->id;
        $kurikulum->update($data);

        return back();
    }
}
