<?php

namespace App\Http\Controllers\MasterData\MataKuliah;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\Matakuliah\MasterMKRequest;
use App\Models\MasterData\Matakuliah\MasterMK;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class MasterMKController extends Controller implements HasMiddleware
{
    // middleware method to define permissions for the controller actions
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.matakuliah.master-mk.index', only: ['index']),
            new Middleware('permission:master-data.matakuliah.master-mk.create', only: ['create', 'store']),
            new Middleware('permission:master-data.matakuliah.master-mk.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.matakuliah.master-mk.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $masterMK = MasterMK::search()
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('master-data/matakuliah/master-mk/index', [
            'masterMK' => $masterMK,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(MasterMKRequest $request)
    {
        try {
            $validated = $request->validated();
            $validated['created_by'] = auth()->id();

            MasterMK::create($validated);

            return back();
        } catch (\Exception $e) {
            return redirect()
                ->back()
                ->withInput()
                ->with('error', 'Terjadi kesalahan saat menyimpan data: '.$e->getMessage());
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(MasterMKRequest $request, MasterMK $masterMk)
    {
        try {
            $validated = $request->validated();
            $validated['updated_by'] = auth()->id();

            $masterMk->update($validated);

            return back();
        } catch (\Exception $e) {
            return redirect()
                ->back()
                ->withInput()
                ->with('error', 'Terjadi kesalahan saat memperbarui data: '.$e->getMessage());
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(MasterMK $masterMk)
    {
        try {
            $masterMk->delete();

            return back();
        } catch (\Exception $e) {
            return redirect()
                ->back()
                ->with('error', 'Terjadi kesalahan saat menghapus data: '.$e->getMessage());
        }
    }
}
