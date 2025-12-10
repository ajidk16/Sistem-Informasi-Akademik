<?php

namespace App\Http\Controllers\MasterData\Referensi;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\Referensi\UnitOrganisasiRequest;
use App\Models\MasterData\Referensi\UnitOrganisasi;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class UnitOrganisasiController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.referensi.unit-organisasi.index', only: ['index']),
            new Middleware('permission:master-data.referensi.unit-organisasi.create', only: ['create', 'store']),
            new Middleware('permission:master-data.referensi.unit-organisasi.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.referensi.unit-organisasi.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $unitOrganisasi = UnitOrganisasi::select('id', 'nama', 'status')
            ->search()
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('master-data/referensi/unit-organisasi/index', [
            'unitOrganisasi' => $unitOrganisasi,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function store(UnitOrganisasiRequest $request)
    {
        $data = $request->validated();
        $data['created_by'] = auth()->id();
        UnitOrganisasi::create($data);

        return back();
    }

    public function update(UnitOrganisasiRequest $request, UnitOrganisasi $unitOrganisasi)
    {
        $data = $request->validated();
        $data['updated_by'] = auth()->id();
        $unitOrganisasi->update($data);

        return back();
    }

    public function destroy(UnitOrganisasi $unitOrganisasi)
    {
        $unitOrganisasi->delete();

        return back();
    }
}
