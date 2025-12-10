<?php

namespace App\Http\Controllers\MasterData\Referensi;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\Referensi\StoreStatusMahasiswaRequest;
use App\Models\MasterData\Kampus;
use App\Models\MasterData\Referensi\StatusMahasiswa;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Auth;

class StatusMahasiswaController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.referensi.status-mahasiswa.index', only: ['index']),
            new Middleware('permission:master-data.referensi.status-mahasiswa.create', only: ['create', 'store']),
            new Middleware('permission:master-data.referensi.status-mahasiswa.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.referensi.status-mahasiswa.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);
        // Get status mahasiswa
        $statusMahasiswa = StatusMahasiswa::select('id', 'kode', 'nama', 'status')
            ->search()
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        // Render view
        return inertia('master-data/referensi/status-mahasiswa/index', [
            'statusMahasiswa' => $statusMahasiswa,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function store(StoreStatusMahasiswaRequest $request)
    {
        $data = $request->validated();
        $data['created_by'] = auth()->id();
        // kampus_id
        $data['kampus_id'] = Kampus::first()->id ?? null;

        $statusMahasiswa = StatusMahasiswa::create($data);

        activity('Status Mahasiswa')
            ->causedBy(Auth::user())
            ->performedOn($statusMahasiswa)
            ->withProperties(['attributes' => $data])
            ->log('User '.Auth::user()->email.' menambah Status Mahasiswa');

        return back();
    }

    public function update(StoreStatusMahasiswaRequest $request, $id)
    {
        $statusMahasiswa = StatusMahasiswa::findOrFail($id);
        $before = $statusMahasiswa->toArray();

        $data = $request->validated();
        $data['updated_by'] = auth()->id();
        $data['kampus_id'] = Kampus::first()->id ?? null;

        $statusMahasiswa->update($data);

        $after = $statusMahasiswa->fresh()->toArray();

        $properties = [
            'before' => $before,
            'after' => $after,
            'attributes' => $data,
        ];

        activity('Status Mahasiswa')
            ->causedBy(Auth::user())
            ->performedOn($statusMahasiswa)
            ->withProperties($properties)
            ->log('User '.Auth::user()->email.' mengubah Status Mahasiswa');

        return back();
    }
}
