<?php

namespace App\Http\Controllers\MasterData\Biaya;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\Biaya\BeasiswaRequest;
use App\Models\MasterData\Biaya\Beasiswa;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class BeasiswaController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.biaya.beasiswa.index', only: ['index']),
            new Middleware('permission:master-data.biaya.beasiswa.create', only: ['store']),
            new Middleware('permission:master-data.biaya.beasiswa.update', only: ['update']),
            new Middleware('permission:master-data.biaya.beasiswa.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $beasiswa = Beasiswa::search()
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('master-data/biaya-potongan/beasiswa/index', [
            'beasiswa' => $beasiswa,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    /**
     * Store a newly created beasiswa in storage.
     */
    public function store(BeasiswaRequest $request)
    {
        try {
            $data = $request->getValidatedDataForStore();

            Beasiswa::create($data);

            return to_route('master-data.biaya-potongan.beasiswa.index');
        } catch (\Exception $e) {
            return redirect()
                ->back()
                ->withInput()
                ->with('error', 'Terjadi kesalahan saat menyimpan data: '.$e->getMessage());
        }
    }

    /**
     * Update the specified beasiswa in storage.
     */
    public function update(BeasiswaRequest $request, Beasiswa $beasiswa)
    {
        try {
            $data = $request->getValidatedDataForUpdate();

            $beasiswa->update($data);

            return to_route('master-data.biaya-potongan.beasiswa.index');
        } catch (\Exception $e) {
            return redirect()
                ->back()
                ->withInput()
                ->with('error', 'Terjadi kesalahan saat memperbarui data: '.$e->getMessage());
        }
    }

    /**
     * Remove the specified beasiswa from storage.
     */
    public function destroy(Beasiswa $beasiswa)
    {
        try {
            $beasiswa->delete();

            return redirect()
                ->route('master-data.biaya-potongan.beasiswa.index')
                ->with('success', 'Data beasiswa berhasil dihapus.');
        } catch (\Exception $e) {
            return redirect()
                ->back()
                ->with('error', 'Terjadi kesalahan saat menghapus data: '.$e->getMessage());
        }
    }
}
