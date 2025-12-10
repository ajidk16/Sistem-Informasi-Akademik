<?php

namespace App\Http\Controllers\MasterData\MataKuliah;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\Matakuliah\NilaiRequest;
use App\Models\MasterData\Matakuliah\Nilai;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class NilaiController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.matakuliah.nilai.index', only: ['index']),
            new Middleware('permission:master-data.matakuliah.nilai.create', only: ['create', 'store']),
            new Middleware('permission:master-data.matakuliah.nilai.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.matakuliah.nilai.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $nilai = Nilai::latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('master-data/matakuliah/nilai/index', [
            'nilai' => $nilai,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function store(NilaiRequest $request)
    {
        $data = $request->validated();
        $data['created_by'] = auth()->user()->id;
        $nilai = Nilai::create($data);

        return back();
    }

    public function update(NilaiRequest $request, $id)
    {
        $data = $request->validated();
        $data['updated_by'] = auth()->user()->id;
        $nilai = Nilai::findOrFail($id);
        $nilai->update($data);

        return back();
    }
}
