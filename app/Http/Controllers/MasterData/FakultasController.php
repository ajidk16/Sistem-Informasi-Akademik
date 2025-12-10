<?php

namespace App\Http\Controllers\MasterData;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\FakultasRequest;
use App\Models\MasterData\Fakultas;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Auth;

class FakultasController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.fakultas.index', only: ['index']),
            new Middleware('permission:master-data.fakultas.create', only: ['create', 'store']),
            new Middleware('permission:master-data.fakultas.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.fakultas.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        // Get Fakultas data with prodi relationship
        $fakultas = Fakultas::with(['prodi' => function ($query) {
            $query->select('id', 'kode_prodi', 'nama_prodi', 'fakultas_id', 'jenjang', 'format_nim', 'batas_studi', 'status');
        }])
            ->select('id', 'kode_fakultas', 'nama_fakultas', 'nama_institusi', 'pejabat_fakultas', 'nama_jabatan', 'status')
            ->search()
            ->with('prodi')
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        // Render view
        return inertia('master-data/fakultas/index', [
            'fakultas' => $fakultas,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function store(FakultasRequest $request)
    {
        $data = $request->validated();
        $data['created_by'] = Auth::id();
        Fakultas::create($data);

        return back();
    }

    public function update(FakultasRequest $request, $id)
    {
        $fakultas = Fakultas::findOrFail($id);
        $data = $request->validated();
        $data['updated_by'] = Auth::id();
        $fakultas->update($data);

        return back();
    }
}
