<?php

namespace App\Http\Controllers\Pmb;

use App\Http\Controllers\Controller;
use App\Models\Pmb\PembayaranFormulir;
use App\Models\Trx\Pembayaran;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Storage;

class PembayaranFormulirController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:pmb.pembayaran-formulir.index', only: ['index']),
            new Middleware('permission:pmb.pembayaran-formulir.create', only: ['create', 'store']),
            // new Middleware('permission:pmb.pembayaran-formulir.update', only: ['edit', 'update']),
            // new Middleware('permission:pmb.pembayaran-formulir.delete', only: ['destroy']),
        ];
    }

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $currentPage = request()->input('page', 1);
        $perPage = request()->input('per_page', 10);

        $query = PembayaranFormulir::query()
            ->search()
            ->withCount(['formulir as jumlah_terjual']); // ambil total terjual

        $data = $query->paginate($perPage, ['*'], 'page', $currentPage);


        // return $data;
        return inertia('pmb/pembayaran-formulir/index', [
            'PembayaranFormulir' => $data,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Request $request, string $id)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $pembayaran = Pembayaran::with('detailPembayaran', 'pmb_formulir', 'pmb_formulir.prodi', 'pmb_formulir.biodata')
            ->where('formulir_pmb_id', $id)
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();


        return inertia('pmb/pembayaran-formulir/edit/index', [
            'id' => $id,
            'pembayaran' => $pembayaran,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $data = $request->validate([
            'file' => 'required|file|mimes:jpg,jpeg,png,pdf|max:2048',
            'status' => 'nullable|string|in:pending,success,batal',
        ]);

        // dd($data);
        $pembayaran = Pembayaran::findOrFail($id);


        if ($request->hasFile('file')) {
            // Delete old file if exists
            if ($pembayaran->file && Storage::disk('public')->exists($pembayaran->file)) {
            Storage::disk('public')->delete($pembayaran->file);
            }
            
            $file = $request->file('file');
            $filename = time() . '_' . $file->getClientOriginalName();
            $path = $file->storeAs('pmb/formulir-pembayaran', $filename, 'public');
            $data['file'] = $path;
        } else {
            unset($data['file']);
        }

        $pembayaran->update($data);

        return back();
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
