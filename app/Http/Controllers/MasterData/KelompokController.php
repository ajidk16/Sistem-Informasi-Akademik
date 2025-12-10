<?php

namespace App\Http\Controllers\MasterData;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\KelompokRequest;
use App\Models\MasterData\Kelompok;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class KelompokController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.kelompok.index', only: ['index']),
            new Middleware('permission:master-data.kelompok.create', only: ['create', 'store']),
            new Middleware('permission:master-data.kelompok.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.kelompok.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        // Get jenjangs
        $kelompok = Kelompok::select('id', 'kode', 'nama', 'status')
            ->search()
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        // Render view
        return inertia('master-data/kelompok/index', [
            'kelompok' => $kelompok,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function store(KelompokRequest $request)
    {

        Kelompok::create([
            'kode' => $request->kode,
            'nama' => $request->nama,
            'status' => $request->status,
            'created_by' => auth()->id(),
        ]);

        return back();
    }

    public function update(KelompokRequest $request, Kelompok $kelompok)
    {
        // Update Jenjang
        $kelompok->update([
            'kode' => $request->kode,
            'nama' => $request->nama,
            'status' => $request->status,
            'updated_by' => auth()->id(),
        ]);

        return back();
    }

    public function destroy(Kelompok $kelompok)
    {
        // Delete Jenjang
        $kelompok->delete();

        return back();
    }
}
