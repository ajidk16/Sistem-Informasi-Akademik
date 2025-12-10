<?php

namespace App\Http\Controllers\Baa;

use App\Http\Controllers\Controller;
use App\Http\Requests\Baa\StatusKeluarRequest;
use App\Models\Baa\MahasiswaProsesStatus;
use App\Models\MasterData\Mahasiswa\Mahasiswa;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Auth;

class StatusKeluarController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:baa.status-keluar.index', only: ['index']),
            new Middleware('permission:baa.status-keluar.create', only: ['create', 'store']),
            new Middleware('permission:baa.status-keluar.update', only: ['edit', 'update']),
            new Middleware('permission:baa.status-keluar.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        // Logic to fetch and return the index view for status keluar
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $mahasiswa = MahasiswaProsesStatus::latest()
            ->where('fakultas_id', $request->fakultas_id)
            ->whereHas('mahasiswa', function ($query) use ($request) {
                $query->where('prodi_id', $request->prodi_id)
                    ->where('kampus_id', $request->kampus_id)
                    ->where('tahun_akademik_id', $request->tahun_akademik_id)
                    ->where('nama', 'like', '%'.$request->search.'%');
            })

            ->with(['mahasiswa.biodata', 'mahasiswa.prodi', 'tahun_akademik', 'status_lama', 'status_baru'])
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('baa/status-keluar/index', [
            'title' => 'Status Keluar',
            'description' => 'Kelola data status keluar mahasiswa',
            // Dynamic lists for filters
            'fakultas' => getFakultas(),
            'prodi' => getProdi(),
            'kampus' => getKampus(),
            'tahun_akademik' => getTahunAkademik(),
            'status_keluar' => $mahasiswa,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function create()
    {
        return inertia('baa/status-keluar/create', [
            'title' => 'Tambah Status Keluar',
            'description' => 'Formulir untuk menambah status keluar mahasiswa',
            'setup_tahun_akademik' => getTahunAkademik(),
            'setup_status_mahasiswa' => getStatusMahasiswa(50, true),
        ]);
    }

    public function store(StatusKeluarRequest $request)
    {
        $validated = $request->validated();
        $mahasiswa = Mahasiswa::findOrFail($request->mahasiswa_id);

        $validated['status_mahasiswa_lama'] = $mahasiswa->status_mahasiswa_id;
        $validated['created_by'] = Auth::id();
        $validated['tanggal'] = date('Y-m-d');
        $validated['fakultas_id'] = $mahasiswa->fakultas_id;
        MahasiswaProsesStatus::create($validated);

        return to_route('baa.status-keluar.index');
    }

    public function edit($id)
    {
        // Load the record with required relationships for the edit page
        $statusKeluar = MahasiswaProsesStatus::with([
            'mahasiswa.biodata',
            'mahasiswa.prodi',
            'tahun_akademik',
            'status_lama',
            'status_baru',
        ])->findOrFail($id);

        return inertia('baa/status-keluar/edit', [
            'title' => 'Edit Status Keluar',
            'description' => 'Formulir untuk mengedit status keluar mahasiswa',
            'statusKeluar' => $statusKeluar,
            // Provide the same setup data as create page
            'setup_tahun_akademik' => getTahunAkademik(),
            'setup_status_mahasiswa' => getStatusMahasiswa(50, true),
        ]);
    }

    public function update(StatusKeluarRequest $request, $id): RedirectResponse
    {
        $validated = $request->validated();
        $status_keluar = MahasiswaProsesStatus::find($id);
        $mahasiswa = Mahasiswa::findOrFail($request->mahasiswa_id);
        $validated['updated_by'] = Auth::id();
        $validated['fakultas_id'] = $mahasiswa->fakultas_id;

        $status_keluar->update($validated);

        return to_route('baa.status-keluar.index');
    }
}
