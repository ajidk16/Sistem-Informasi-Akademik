<?php

namespace App\Http\Controllers\MasterData\MataKuliah;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\Matakuliah\PilihanWajibRequest;
use App\Models\MasterData\Matakuliah\PilihanWajib;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class PilihanWajibController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.matakuliah.pilihan-wajib.index', only: ['index']),
            new Middleware('permission:master-data.matakuliah.pilihan-wajib.create', only: ['create', 'store']),
            new Middleware('permission:master-data.matakuliah.pilihan-wajib.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.matakuliah.pilihan-wajib.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $pilihanWajib = PilihanWajib::search()
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('master-data/matakuliah/pilihan-wajib/index', [
            'pilihanWajib' => $pilihanWajib,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function store(PilihanWajibRequest $request)
    {
        $data = $request->validated();
        $data['created_by'] = auth()->id();

        PilihanWajib::create($data);

        return to_route('master-data.matakuliah.pilihan-wajib.index')
            ->with('success', 'Data pilihan wajib berhasil ditambahkan!');
    }

    public function update(PilihanWajibRequest $request, PilihanWajib $pilihanWajib)
    {
        $data = $request->validated();
        $data['updated_by'] = auth()->id();

        $pilihanWajib->update($data);

        return to_route('master-data.matakuliah.pilihan-wajib.index')
            ->with('success', 'Data pilihan wajib berhasil diperbarui!');
    }

    public function destroy(PilihanWajib $pilihanWajib)
    {
        $pilihanWajib->delete();

        return to_route('master-data.matakuliah.pilihan-wajib.index')
            ->with('success', 'Data pilihan wajib berhasil dihapus!');
    }
}
