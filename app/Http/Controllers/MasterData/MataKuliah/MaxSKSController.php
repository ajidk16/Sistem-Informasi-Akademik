<?php

namespace App\Http\Controllers\MasterData\MataKuliah;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\Matakuliah\MaxSKSRequest;
use App\Models\MasterData\Kelompok;
use App\Models\MasterData\Matakuliah\MaxSKS;
use App\Models\MasterData\Prodi;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class MaxSKSController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.matakuliah.max-sks.index', only: ['index']),
            new Middleware('permission:master-data.matakuliah.max-sks.create', only: ['create', 'store']),
            new Middleware('permission:master-data.matakuliah.max-sks.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.matakuliah.max-sks.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $maxSKS = MaxSKS::latest()
            ->with('prodi', 'kelompok')
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        $prodi = Prodi::active()->get();
        $kelompok = Kelompok::active()->get();

        return inertia('master-data/matakuliah/max-sks/index', [
            'prodi' => $prodi,
            'kelompok' => $kelompok,
            'maxSKS' => $maxSKS,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function store(MaxSKSRequest $request)
    {
        $data = $request->validated();
        $data['created_by'] = auth()->user()->id;
        $maxSKS = MaxSKS::create($data);

        return back();
    }

    public function update(MaxSKSRequest $request, $id)
    {
        $maxSKS = MaxSKS::find($id);
        $data = $request->validated();
        $data['updated_by'] = auth()->user()->id;
        $maxSKS->update($data);

        return back();
    }
}
