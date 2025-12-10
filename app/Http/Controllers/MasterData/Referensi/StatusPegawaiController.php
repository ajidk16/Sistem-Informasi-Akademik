<?php

namespace App\Http\Controllers\MasterData\Referensi;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\Referensi\StatusPegawaiRequest;
use App\Models\MasterData\Referensi\StatusPegawai;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class StatusPegawaiController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.referensi.status-pegawai.index', only: ['index']),
            new Middleware('permission:master-data.referensi.status-pegawai.create', only: ['create', 'store']),
            new Middleware('permission:master-data.referensi.status-pegawai.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.referensi.status-pegawai.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $statusPegawai = StatusPegawai::select('id', 'kode', 'nama', 'status')
            ->search()
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('master-data/referensi/status-pegawai/index', [
            'statusPegawai' => $statusPegawai,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function store(StatusPegawaiRequest $request)
    {
        $data = $request->validated();
        $data['created_by'] = auth()->id();
        StatusPegawai::create($data);

        return back();
    }

    public function update(StatusPegawaiRequest $request, StatusPegawai $statusPegawai)
    {
        $data = $request->validated();
        $data['updated_by'] = auth()->id();
        $statusPegawai->update($data);

        return back();
    }

    public function destroy(StatusPegawai $statusPegawai)
    {
        $statusPegawai->delete();

        return back();
    }
}
