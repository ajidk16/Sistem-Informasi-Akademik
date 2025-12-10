<?php

namespace App\Http\Controllers\MasterData\MataKuliah;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\Matakuliah\KonsentrasiRequest;
use App\Models\MasterData\Matakuliah\Konsentrasi;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class KonsentrasiController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.matakuliah.konsentrasi.index', only: ['index']),
            new Middleware('permission:master-data.matakuliah.konsentrasi.create', only: ['create', 'store']),
            new Middleware('permission:master-data.matakuliah.konsentrasi.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.matakuliah.konsentrasi.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $konsentrasi = Konsentrasi::search()
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('master-data/matakuliah/konsentrasi/index', [
            'konsentrasi' => $konsentrasi,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function store(KonsentrasiRequest $request)
    {
        $data = $request->validated();
        $data['created_by'] = auth()->user()->id;
        $konsentrasi = Konsentrasi::create($data);

        return back();
    }

    public function update(KonsentrasiRequest $request, $id)
    {
        $data = $request->validated();
        $data['updated_by'] = auth()->user()->id;
        $konsentrasi = Konsentrasi::findOrFail($id);
        $konsentrasi->update($data);

        return back();
    }
}
