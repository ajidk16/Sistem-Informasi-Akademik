<?php

namespace App\Http\Controllers\Baa;

use App\Http\Controllers\Controller;
use App\Models\MasterData\Kelompok;
use App\Models\MasterData\Mahasiswa\Mahasiswa;
use App\Models\MasterData\Prodi;
use App\Models\MasterData\Program;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Auth;

class PindahInternalController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:baa.pindah-internal.index', only: ['index']),
            new Middleware('permission:baa.pindah-internal.create', only: ['create', 'store']),
            new Middleware('permission:baa.pindah-internal.update', only: ['edit', 'update']),
            new Middleware('permission:baa.pindah-internal.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);
        $mahasiswa = Mahasiswa::with(['biodata', 'prodi', 'program', 'status_mahasiswa', 'status_awal'])
            ->where('kampus_id', $request->kampus_id)
            ->where('prodi_id', $request->prodi_id)
            ->where('status_mahasiswa_id', $request->status_mahasiswa_id)
            ->where('fakultas_id', $request->fakultas_id)
            ->when($request->get('search'), function ($q, $v) {
                $q->where(function ($sub) use ($v) {
                    $sub->where('nim', 'like', "%{$v}%")
                        ->orWhere('nama', 'like', "%{$v}%");
                });
            })
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('baa/pindah-internal/index', [
            'title' => 'Pindah Internal',
            'description' => 'Kelola data pindah internal mahasiswa',
            // dynamic setups for filters
            'setup_fakultas' => getFakultas(),
            'setup_prodi' => getProdi(),
            'setup_kampus' => getKampus(),
            'status_mahasiswa' => getStatusMahasiswa(),
            'mahasiswa' => $mahasiswa,

        ]);
    }

    public function prodi($nim)
    {
        $nim = decode($nim);
        $mahasiswa = Mahasiswa::with(['biodata', 'prodi', 'program', 'status_mahasiswa', 'status_awal'])->where('nim', $nim)->first();
        $prodi = Prodi::whereNot('id', $mahasiswa->prodi_id)->get();
        $program = Program::active()->get();

        return inertia('baa/pindah-internal/prodi', [
            'title' => 'Pindah Prodi',
            'description' => 'Formulir pindah prodi mahasiswa',
            'mahasiswa' => $mahasiswa,
            'setup_prodi' => $prodi,
            'program' => $program,
        ]);
    }

    public function program($nim)
    {
        $nim = decode($nim);

        $mahasiswa = Mahasiswa::with(['biodata', 'prodi', 'program', 'status_mahasiswa', 'status_awal'])->where('nim', $nim)->first();
        $program = Program::whereNot('id', $mahasiswa->program_id)->active()->get();

        return inertia('baa/pindah-internal/program', [
            'title' => 'Pindah Program',
            'description' => 'Formulir pindah program mahasiswa',
            'mahasiswa' => $mahasiswa,
            'setup_program' => $program,
        ]);
    }

    public function programProccess(Request $request, $nim)
    {
        $nim = decode($nim);
        $mahasiswa = Mahasiswa::where('nim', $nim)->firstOrFail();
        $before = $mahasiswa->program_id;
        $mahasiswa->program_id = $request->program_id;
        $after = $request->program_id;
        $mahasiswa->save();

        $properties = [
            'before' => $before,
            'after' => $after,
            'attributes' => $nim,
        ];

        activity('Pindah Internal Mahasiswa')
            ->causedBy(Auth::user())
            ->performedOn($mahasiswa)
            ->withProperties($properties)
            ->log('User '.Auth::user()->email.' mengubah Pindah Internal Program');

        return response()->json([
            'message' => 'Program mahasiswa berhasil diperbarui.',
            'mahasiswa' => $mahasiswa,
        ]);
    }

    public function kelompok($nim)
    {
        $nim = decode($nim);
        $mahasiswa = Mahasiswa::with(['biodata', 'prodi', 'program', 'status_mahasiswa', 'status_awal', 'status_kelompok'])->where('nim', $nim)->first();
        $kelompok = Kelompok::active()->whereNot('id', $mahasiswa->status_kelompok_id)->get();

        return inertia('baa/pindah-internal/kelompok', [
            'title' => 'Pindah Status Kelompok',
            'description' => 'Formulir pindah status kelompok mahasiswa',
            'mahasiswa' => $mahasiswa,
            'kelompok' => $kelompok,
        ]);
    }

    public function kelompokProccess(Request $request, $nim)
    {
        $nim = decode($nim);
        $mahasiswa = Mahasiswa::where('nim', $nim)->firstOrFail();
        $before = $mahasiswa->status_kelompok_id;
        $after = $request->kelompok_id;
        $mahasiswa->status_kelompok_id = $request->kelompok_id;
        $mahasiswa->save();

        $properties = [
            'before' => $before,
            'after' => $after,
            'attributes' => $nim,
        ];

        activity('Pindah Internal Mahasiswa')
            ->causedBy(Auth::user())
            ->performedOn($mahasiswa)
            ->withProperties($properties)
            ->log('User '.Auth::user()->email.' mengubah Pindah Internal Kelompok');

        return response()->json([
            'message' => 'Kelompok mahasiswa berhasil diperbarui.',
            'mahasiswa' => $mahasiswa,
        ]);
    }

    public function kampus($nim)
    {
        $nim = decode($nim);
        $mahasiswa = Mahasiswa::with(['biodata', 'prodi', 'program', 'status_mahasiswa', 'status_awal'])->where('nim', $nim)->first();
        $kampus = getKampus();

        return inertia('baa/pindah-internal/kampus', [
            'title' => 'Pindah Kampus',
            'description' => 'Formulir pindah kampus mahasiswa',
            'mahasiswa' => $mahasiswa,
            'setup_kampus' => $kampus,
        ]);
    }
}
