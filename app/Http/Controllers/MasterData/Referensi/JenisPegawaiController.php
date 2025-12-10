<?php

namespace App\Http\Controllers\MasterData\Referensi;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\Referensi\JenisPegawaiRequest;
use App\Models\MasterData\Referensi\JenisPegawai;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class JenisPegawaiController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.referensi.jenis-pegawai.index', only: ['index']),
            new Middleware('permission:master-data.referensi.jenis-pegawai.create', only: ['create', 'store']),
            new Middleware('permission:master-data.referensi.jenis-pegawai.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.referensi.jenis-pegawai.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $jenisPegawai = JenisPegawai::select('id', 'nama', 'status')
            ->search()
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('master-data/referensi/jenis-pegawai/index', [
            'jenisPegawai' => $jenisPegawai,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function store(JenisPegawaiRequest $request)
    {

        $data = $request->validated();
        $data['created_by'] = auth()->id();
        JenisPegawai::create($data);

        return back();
    }

    public function update(JenisPegawaiRequest $request, JenisPegawai $jenisPegawai)
    {
        $data = $request->validated();
        $data['updated_by'] = auth()->id();
        $jenisPegawai->update($data);

        return back();
    }

    public function destroy(JenisPegawai $jenisPegawai)
    {
        $jenisPegawai->delete();

        return back();
    }
}
