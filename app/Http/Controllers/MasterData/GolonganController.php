<?php

namespace App\Http\Controllers\MasterData;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\GolonganRequest;
use App\Models\MasterData\Golongan;
use App\Models\MasterData\Prodi;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class GolonganController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.golongan.index', only: ['index']),
            new Middleware('permission:master-data.golongan.create', only: ['create', 'store']),
            new Middleware('permission:master-data.golongan.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.golongan.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $golongan = Golongan::select('id', 'kode', 'nama', 'kategori', 'tunjangan_fungsional', 'tunjangan_sks', 'tunjangan_transport', 'tunjangan_tetap', 'prodi_id', 'status')
            ->search()
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();
        // Ambil semua prodi aktif untuk dropdown
        $allProdi = Prodi::active()->get(['id', 'nama_prodi', 'kode_prodi']);

        // Render view
        return inertia('master-data/golongan/index', [
            'golongan' => $golongan,
            'allProdi' => $allProdi,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function store(GolonganRequest $request)
    {
        $data = $request->validated();
        $data['created_by'] = auth()->id();
        Golongan::create($data);

        return redirect()->route('master-data.golongan.index');
    }

    public function update(GolonganRequest $request, Golongan $golongan)
    {
        $data = $request->validated();
        $data['updated_by'] = auth()->id();
        $golongan->update($data);

        return redirect()->route('master-data.golongan.index');
    }
}
