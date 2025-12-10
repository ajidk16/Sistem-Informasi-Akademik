<?php

namespace App\Http\Controllers\MasterData\Referensi;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\JenjangRequest;
use App\Models\MasterData\Referensi\Jenjang;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class JenjangController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.referensi.jenjang.index', only: ['index']),
            new Middleware('permission:master-data.referensi.jenjang.create', only: ['create', 'store']),
            new Middleware('permission:master-data.referensi.jenjang.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.referensi.jenjang.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        // Get jenjangs
        $jenjangs = Jenjang::select('id', 'kode', 'nama', 'status')
            ->search()
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        // Render view
        return inertia('master-data/referensi/jenjang/index', [
            'jenjangs' => $jenjangs,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function store(JenjangRequest $request)
    {
        // Create Jenjang
        Jenjang::create([
            'kode' => $request->kode,
            'nama' => $request->nama,
            'status' => $request->status,
            'created_by' => auth()->id(),
        ]);

        return to_route('master-data.referensi.jenjang.index');
    }

    public function update(JenjangRequest $request, Jenjang $jenjang)
    {
        // Update Jenjang
        $jenjang->update([
            'kode' => $request->kode,
            'nama' => $request->nama,
            'status' => $request->status,
            'updated_by' => auth()->id(),
        ]);

        return back();
    }

    public function destroy(Jenjang $jenjang)
    {
        $jenjang->delete();

        return redirect()->back()->with('success', 'Jenjang berhasil dihapus!');
    }
}
