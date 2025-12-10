<?php

namespace App\Http\Controllers\MasterData\Biaya;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\Biaya\BiayaPotonganRequest;
use App\Models\MasterData\Biaya\BiayaPotongan;
use App\Models\MasterData\Rekening;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class BiayaController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.biaya.potongan.index', only: ['index']),
            new Middleware('permission:master-data.biaya.potongan.create', only: ['store']),
            new Middleware('permission:master-data.biaya.potongan.update', only: ['update']),
            new Middleware('permission:master-data.biaya.potongan.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $biaya_potongan = BiayaPotongan::select('id', 'urutan', 'nama', 'm_rekening_id', 'jenis_transaksi', 'baris', 'tampilkan_detail', 'denda', 'jumlah_default', 'besar_default', 'potong_beasiswa', 'penambahan_bipot', 'status', 'keterangan')
            ->search()
            ->with('rekening')
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();
        $rekening = Rekening::all();

        return inertia('master-data/biaya-potongan/biaya/index', [
            'biaya_potongan' => $biaya_potongan,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
            'rekening' => $rekening,
        ]);
    }

    public function create()
    {
        // This method can be used if needed for a separate create page
        return inertia('master-data/biaya-potongan/biaya/create');
    }

    public function store(BiayaPotonganRequest $request)
    {
        BiayaPotongan::create($request->getValidatedDataForStore());

        return to_route('master-data.biaya-potongan.biaya.index');
    }

    public function edit(BiayaPotongan $biaya)
    {
        // This method can be used if needed for a separate edit page
        return inertia('master-data/biaya-potongan/biaya/edit', [
            'biaya' => $biaya,
        ]);
    }

    public function update(BiayaPotonganRequest $request, BiayaPotongan $biaya)
    {
        // dd($biaya);
        $biaya->update($request->getValidatedDataForUpdate());

        return redirect()->route('master-data.biaya-potongan.biaya.index');
    }

    public function biaya(Request $request)
    {
        $biaya_potongan = BiayaPotongan::where('jenis_transaksi', $request->jenis_transaksi)
            ->get();

        return $biaya_potongan;

    }
}
