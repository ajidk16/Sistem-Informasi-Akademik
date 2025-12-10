<?php

namespace App\Http\Controllers\MasterData\Referensi;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\Referensi\JenisSekolahRequest;
use App\Models\MasterData\Referensi\JenisSekolah;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Auth;

class JenisSekolahController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.referensi.jenis-sekolah.index', only: ['index']),
            new Middleware('permission:master-data.referensi.jenis-sekolah.create', only: ['create', 'store']),
            new Middleware('permission:master-data.referensi.jenis-sekolah.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.referensi.jenis-sekolah.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $jenisSekolah = JenisSekolah::select('id', 'kode', 'nama', 'status')
            ->search()
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('master-data/referensi/jenis-sekolah/index', [
            'jenisSekolah' => $jenisSekolah,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function store(JenisSekolahRequest $request)
    {
        $data = $request->validated();
        $data['created_by'] = Auth::id();
        JenisSekolah::create($data);

        return back();
    }

    public function update(JenisSekolahRequest $request, $id)
    {
        $jenisSekolah = JenisSekolah::findOrFail($id);
        $data = $request->validated();
        $data['updated_by'] = Auth::id();
        $jenisSekolah->update($data);

        return back();
    }
}
