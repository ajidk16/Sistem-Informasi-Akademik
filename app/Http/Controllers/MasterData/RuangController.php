<?php

namespace App\Http\Controllers\MasterData;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\RuangRequest;
use App\Models\MasterData\Kampus;
use App\Models\MasterData\Prodi;
use App\Models\MasterData\Ruang;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class RuangController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.ruang.index', only: ['index']),
            new Middleware('permission:master-data.ruang.create', only: ['create', 'store']),
            new Middleware('permission:master-data.ruang.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.ruang.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        // Get jenjangs
        $ruang = Ruang::select('id', 'kode', 'nama', 'status')
            ->search()
            ->where('kampus_id', $request->input('kampus_id', null))
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();
        $kampus = Kampus::active()->get(['id', 'nama', 'kode']);

        // Render view
        return inertia('master-data/ruang/index', [
            'ruang' => $ruang,
            'kampus' => $kampus,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function create()
    {
        $allProdi = Prodi::active()->get(['id', 'nama_prodi', 'kode_prodi']);
        $allKampus = Kampus::active()->get(['id', 'nama', 'kode']);

        return inertia('master-data/ruang/create', [
            'allProdi' => $allProdi,
            'allKampus' => $allKampus,
        ]);
    }

    public function store(RuangRequest $request)
    {
        $data = $request->validated();
        $data['created_by'] = auth()->id();
        $ruang = Ruang::create($data);
        // Simpan relasi prodi jika ada
        if ($request->has('prodi_id') && is_array($request->prodi_id)) {
            $ruang->prodis()->sync($request->prodi_id);
        }

        return to_route('master-data.ruang.index');
    }

    public function edit(Ruang $ruang)
    {
        $allProdi = Prodi::active()->get(['id', 'nama_prodi', 'kode_prodi']);
        $allKampus = Kampus::active()->get(['id', 'nama', 'kode']);
        // Ambil prodi_id yang sudah terhubung dengan ruang
        $ruang->load('prodis');
        $ruangData = $ruang->toArray();
        $ruangData['prodi_id'] = $ruang->prodis->pluck('id')->toArray();

        return inertia('master-data/ruang/edit', [
            'ruang' => $ruangData,
            'allProdi' => $allProdi,
            'allKampus' => $allKampus,
        ]);
    }

    public function update(RuangRequest $request, Ruang $ruang)
    {
        $data = $request->validated();
        $data['updated_by'] = auth()->id();
        $ruang->update($data);
        // Update relasi prodi jika ada
        if ($request->has('prodi_id') && is_array($request->prodi_id)) {
            $ruang->prodis()->sync($request->prodi_id);
        }

        return to_route('master-data.ruang.index');
    }

    public function destroy(Ruang $ruang)
    {
        $ruang->prodis()->detach();
        $ruang->delete();

        return to_route('master-data.ruang.index');
    }
}
