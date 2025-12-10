<?php

namespace App\Http\Controllers\MasterData\MataKuliah;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\Matakuliah\JenisKurikulumRequest;
use App\Models\MasterData\Matakuliah\JenisKurikulum;
use App\Models\MasterData\Prodi;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class JenisKurikulumController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.matakuliah.jenis-kurikulum.index', only: ['index']),
            new Middleware('permission:master-data.matakuliah.jenis-kurikulum.create', only: ['create', 'store']),
            new Middleware('permission:master-data.matakuliah.jenis-kurikulum.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.matakuliah.jenis-kurikulum.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $jenisKurikulum = JenisKurikulum::search()
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();
        $prodi = Prodi::active()->get();

        return inertia('master-data/matakuliah/jenis-kurikulum/index', [
            'jenisKurikulum' => $jenisKurikulum,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
            'prodi' => $prodi,
        ]);
    }

    public function store(JenisKurikulumRequest $request)
    {
        JenisKurikulum::create($request->validated());

        return redirect()->route('master-data.matakuliah.jenis-kurikulum.index')
            ->with('success', 'Data jenis kurikulum berhasil ditambahkan!');
    }

    public function update(JenisKurikulumRequest $request, JenisKurikulum $jenisKurikulum)
    {
        $jenisKurikulum->update($request->validated());

        return redirect()->route('master-data.matakuliah.jenis-kurikulum.index')
            ->with('success', 'Data jenis kurikulum berhasil diperbarui!');
    }

    public function destroy(JenisKurikulum $jenisKurikulum)
    {
        try {
            $jenisKurikulum->delete();

            return redirect()->route('master-data.matakuliah.jenis-kurikulum.index')
                ->with('success', 'Data jenis kurikulum berhasil dihapus!');
        } catch (\Exception $e) {
            return redirect()->route('master-data.matakuliah.jenis-kurikulum.index')
                ->with('error', 'Terjadi kesalahan saat menghapus data: '.$e->getMessage());
        }
    }
}
