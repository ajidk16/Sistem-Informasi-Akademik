<?php

namespace App\Http\Controllers\MasterData\Referensi;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\Referensi\PosisiPegawaiRequest;
use App\Models\MasterData\Referensi\PosisiPegawai;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class PosisiPegawaiController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.referensi.posisi-pegawai.index', only: ['index']),
            new Middleware('permission:master-data.referensi.posisi-pegawai.create', only: ['create', 'store']),
            new Middleware('permission:master-data.referensi.posisi-pegawai.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.referensi.posisi-pegawai.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $posisiPegawai = PosisiPegawai::select('id', 'kode', 'nama', 'def', 'honor_mengajar', 'status')
            ->search()
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('master-data/referensi/posisi-pegawai/index', [
            'posisiPegawai' => $posisiPegawai,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function store(PosisiPegawaiRequest $request)
    {
        $data = $request->validated();
        $data['created_by'] = auth()->id();
        PosisiPegawai::create($data);

        return back();
    }

    public function update(PosisiPegawaiRequest $request, PosisiPegawai $posisiPegawai)
    {
        $data = $request->validated();
        $data['updated_by'] = auth()->id();
        $posisiPegawai->update($data);

        return back();
    }

    public function destroy(PosisiPegawai $posisiPegawai)
    {
        $posisiPegawai->delete();

        return back()->with('success', 'Posisi Pegawai berhasil dihapus.');
    }
}
