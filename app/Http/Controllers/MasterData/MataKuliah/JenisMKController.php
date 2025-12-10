<?php

namespace App\Http\Controllers\MasterData\MataKuliah;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\Matakuliah\JenisMKRequest;
use App\Models\MasterData\Matakuliah\JenisMK;
use App\Models\MasterData\Prodi;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class JenisMKController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.matakuliah.jenis-mk.index', only: ['index']),
            new Middleware('permission:master-data.matakuliah.jenis-mk.create', only: ['create', 'store']),
            new Middleware('permission:master-data.matakuliah.jenis-mk.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.matakuliah.jenis-mk.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $jenisMK = JenisMK::search()
            ->latest()
            ->with('prodi')
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();
        $prodis = Prodi::active()->get();

        return inertia('master-data/matakuliah/jenis-mk/index', [
            'jenisMK' => $jenisMK,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
            'prodis' => $prodis,
        ]);
    }

    public function store(JenisMKRequest $request)
    {
        $data = $request->validated();
        $data['created_by'] = auth()->user()->id;
        JenisMK::create($data);

        return back();
    }

    public function update(JenisMKRequest $request, $id)
    {
        $jenisMK = JenisMK::findOrFail($id);
        $data = $request->validated();
        $data['updated_by'] = auth()->user()->id;
        $jenisMK->update($data);

        return back();
    }
}
