<?php

namespace App\Http\Controllers\MasterData;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\RekeningRequest;
use App\Models\MasterData\Kampus;
use App\Models\MasterData\Rekening;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class RekeningController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.rekening.index', only: ['index']),
            new Middleware('permission:master-data.rekening.create', only: ['create', 'store']),
            new Middleware('permission:master-data.rekening.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.rekening.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);
        //  get permissions
        $rekening = Rekening::search()
            ->select('id', 'kode', 'nama_rekening', 'nomor_rekening', 'bank', 'cabang', 'kampus_id', 'status')
            ->with('kampus')
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        // render view
        return inertia('master-data/rekening/index', [
            'rekening' => $rekening,

            'currentPage' => $currentPage,
            'perPage' => $perPage]);
    }

    public function create()
    {
        $kampus = Kampus::get();

        // render view
        return inertia('master-data/rekening/create', [
            'kampus' => $kampus,
        ]);
    }

    public function store(RekeningRequest $request)
    {

        // create by
        Rekening::create([
            'kode' => $request->kode,
            'nama_rekening' => $request->nama_rekening,
            'nomor_rekening' => $request->nomor_rekening,
            'bank' => $request->bank,
            'cabang' => $request->cabang,
            'kampus_id' => $request->kampus_id,
            'status' => $request->status === 'aktif' ? 'aktif' : 'nonaktif',
            'created_by' => auth()->id(),
        ]);

        return to_route('master-data.rekening.index');
    }

    public function edit(Rekening $rekening)
    {
        $kampus = Kampus::get();

        // render view
        return inertia('master-data/rekening/edit', [
            'kampus' => $kampus,
            'rekening' => $rekening,
        ]);
    }

    public function update(RekeningRequest $request, Rekening $rekening)
    {
        // update by
        $rekening->update([
            'kode' => $request->kode,
            'nama_rekening' => $request->nama_rekening,
            'nomor_rekening' => $request->nomor_rekening,
            'bank' => $request->bank,
            'cabang' => $request->cabang,
            'kampus_id' => $request->kampus_id,
            'status' => $request->status === 'aktif' ? 'aktif' : 'nonaktif',
            'updated_by' => auth()->id(),
        ]);

        return to_route('master-data.rekening.index');
    }

    public function destroy(Rekening $rekening)
    {
        // delete by
        $rekening->delete();

        return back();
    }
}
