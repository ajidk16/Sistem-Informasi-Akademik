<?php

namespace App\Http\Controllers\MasterData;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\JenisArsipRequest;
use App\Models\MasterData\JenisArsip;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class JenisArsipController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.jenis-arsip.index', only: ['index']),
            new Middleware('permission:master-data.jenis-arsip.create', only: ['create', 'store']),
            new Middleware('permission:master-data.jenis-arsip.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.jenis-arsip.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);
        //  get permissions
        $jenis_arsip = JenisArsip::select('id', 'name', 'kode', 'status')
            ->search()
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        // render view
        return inertia('master-data/jenis-arsip/index', [
            'jenis_arsip' => $jenis_arsip,
            'currentPage' => $currentPage,
            'perPage' => $perPage]);
    }

    public function store(JenisArsipRequest $request)
    {
        $data = $request->validated();
        $data['created_by'] = auth()->id();
        JenisArsip::create($data);

        return back();

    }

    public function update(JenisArsipRequest $request, JenisArsip $jenis_arsip)
    {
        $data = $request->validated();
        $data['updated_by'] = auth()->id();
        $jenis_arsip->update($data);

        return back();
    }

    public function destroy(JenisArsip $jenis_arsip)
    {
        // delete by
        $jenis_arsip->delete();

        return back()->with('success', 'Jenis Arsip berhasil dihapus.');
    }
}
