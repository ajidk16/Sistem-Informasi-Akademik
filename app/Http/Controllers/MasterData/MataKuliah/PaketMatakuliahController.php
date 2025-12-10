<?php

namespace App\Http\Controllers\MasterData\MataKuliah;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\Matakuliah\PaketMatakuliahRequest;
use App\Models\MasterData\Matakuliah\Kurikulum;
use App\Models\MasterData\Matakuliah\PaketMatakuliah;
use App\Models\MasterData\Prodi;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class PaketMatakuliahController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.matakuliah.paket.index', only: ['index']),
            new Middleware('permission:master-data.matakuliah.paket.create', only: ['create', 'store']),
            new Middleware('permission:master-data.matakuliah.paket.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.matakuliah.paket.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $paketMatakuliah = PaketMatakuliah::latest()
            ->with('prodi', 'kurikulum')
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();
        $prodi = Prodi::active()->get();
        $kurikulum = Kurikulum::active()->get();

        return inertia('master-data/matakuliah/paket-matakuliah/index', [
            'paketMatakuliah' => $paketMatakuliah,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
            'prodi' => $prodi,
            'kurikulum' => $kurikulum,
        ]);
    }

    public function store(PaketMatakuliahRequest $request)
    {
        $data = $request->validated();
        $data['created_by'] = auth()->user()->id;
        $paketMatakuliah = PaketMatakuliah::create($data);

        return back();
    }

    public function update(PaketMatakuliahRequest $request, $id)
    {
        $paketMatakuliah = PaketMatakuliah::find($id);
        $data = $request->validated();
        $data['updated_by'] = auth()->user()->id;
        $paketMatakuliah->update($data);

        return back();
    }
}
