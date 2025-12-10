<?php

namespace App\Http\Controllers\MasterData\MataKuliah;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\Matakuliah\MataKuliahRequest;
use App\Models\MasterData\Matakuliah\JenisKurikulum;
use App\Models\MasterData\Matakuliah\JenisMK;
use App\Models\MasterData\Matakuliah\Konsentrasi;
use App\Models\MasterData\Matakuliah\Kurikulum;
use App\Models\MasterData\Matakuliah\MasterMK;
use App\Models\MasterData\Matakuliah\Matakuliah;
use App\Models\MasterData\Matakuliah\PilihanWajib;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class MataKuliahController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.matakuliah.matakuliah.index', only: ['index']),
            new Middleware('permission:master-data.matakuliah.matakuliah.create', only: ['create', 'store']),
            new Middleware('permission:master-data.matakuliah.matakuliah.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.matakuliah.matakuliah.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        // Assuming you have a Matakuliah model to fetch data
        $matakuliah = Matakuliah::search()
            ->latest()
            ->with(['konsentrasi', 'masterMk', 'jenisMk', 'kurikulum', 'jenisKurikulum', 'jenisPilihan'])

            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('master-data/matakuliah/matakuliah/index', [
            'matakuliah' => $matakuliah,
            'currentPage' => $currentPage,
            'perPage' => $perPage,

        ]);
    }

    public function create()
    {
        $mastermk = MasterMK::active()->get();
        $kurikulum = Kurikulum::active()->get();
        $jenismk = JenisMK::active()->get();
        $jeniskurikulum = JenisKurikulum::active()->get();
        $dosen = User::orderBy('name')->get();
        $pilihanwajib = PilihanWajib::active()->get();
        $konsentrasi = Konsentrasi::active()->get();

        return inertia('master-data/matakuliah/matakuliah/create', [
            'kurikulum' => $kurikulum,
            'jenismk' => $jenismk,
            'jeniskurikulum' => $jeniskurikulum,
            'dosen' => $dosen,
            'mastermk' => $mastermk,
            'pilihanwajib' => $pilihanwajib,
            'konsentrasi' => $konsentrasi,
        ]);
    }

    public function store(MataKuliahRequest $request)
    {
        $data = $request->validated();
        $data['created_by'] = auth()->id();
        Matakuliah::create($data);

        return to_route('master-data.matakuliah.mata-kuliah.index');
    }

    public function edit($id)
    {
        $matakuliah = Matakuliah::findOrFail($id);
        $mastermk = MasterMK::active()->get();
        $kurikulum = Kurikulum::active()->get();
        $jenismk = JenisMK::active()->get();
        $jeniskurikulum = JenisKurikulum::active()->get();
        $dosen = User::orderBy('name')->get();
        $pilihanwajib = PilihanWajib::active()->get();
        $konsentrasi = Konsentrasi::active()->get();

        return inertia('master-data/matakuliah/matakuliah/edit', [
            'matakuliah' => $matakuliah,
            'kurikulum' => $kurikulum,
            'jenismk' => $jenismk,
            'jeniskurikulum' => $jeniskurikulum,
            'dosen' => $dosen,
            'mastermk' => $mastermk,
            'pilihanwajib' => $pilihanwajib,
            'konsentrasi' => $konsentrasi,
        ]);
    }

    public function update(MataKuliahRequest $request, $id)
    {
        $data = $request->validated();
        $data['updated_by'] = auth()->id();
        $matakuliah = Matakuliah::findOrFail($id);
        $matakuliah->update($data);

        return to_route('master-data.matakuliah.mata-kuliah.index');
    }
}
