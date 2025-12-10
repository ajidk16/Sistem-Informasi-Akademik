<?php

namespace App\Http\Controllers\Baa;

use App\Http\Controllers\Controller;
use App\Http\Requests\Baa\KelasRequest;
use App\Models\Baa\Kelas;
use App\Models\MasterData\Mahasiswa\Mahasiswa;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Inertia\Inertia;

class KelasController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:baa.kelas.index', only: ['index']),
            new Middleware('permission:baa.kelas.create', only: ['create', 'store']),
            new Middleware('permission:baa.kelas.update', only: ['edit', 'update']),
            new Middleware('permission:baa.kelas.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $kelas = Kelas::select('id', 'nama', 'program_id', 'prodi_id', 'kampus_id', 'tahun_id', 'kapasitas_max', 'kapasitas_min', 'status')
            ->with(['program', 'prodi', 'kampus', 'tahunAkademik']) // Eager load relationships
            ->search() // Uncomment jika ada fitur search
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return Inertia::render('baa/kelas/index', [
            'kelas' => $kelas,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function store(KelasRequest $request)
    {
        $validated = $request->validated();
        Kelas::create($validated);

        return to_route('baa.kelas.index');
    }

    public function update(KelasRequest $request, $id)
    {
        $kelas = Kelas::findOrFail($id);
        $validated = $request->validated();
        $kelas->update($validated);

        return to_route('baa.kelas.index');
    }

    public function filter(Request $request)
    {
        $filters = $request->only(['program_id', 'prodi_id', 'kampus_id', 'tahun_id']);
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $query = Kelas::query()
            ->with(['program', 'prodi', 'kampus', 'tahunAkademik'])
            ->active()
            ->search();

        foreach ($filters as $key => $value) {
            if ($value) {
                $query->where($key, $value);
            }
        }

        $data = $query->paginate($perPage, ['*'], 'page', $currentPage);

        return $data->toArray();
    }

    public function pembagianKelas(Request $request)
    {
        $mahasiswa = Mahasiswa::where('program_id', $request->m_program_id ?? $request->program_id)
            ->where('prodi_id', $request->m_prodi_id ?? $request->prodi_id)
            ->where('kampus_id', $request->kampus_id)
            ->where('tahun_id', $request->tahun_akademik_id)
            ->whereNull('kelas_id')
            ->with(['biodata', 'prodi', 'program'])
            ->paginate(100);
        $kelas = Mahasiswa::where('program_id', $request->program_id ?? $request->m_program_id)
            ->where('prodi_id', $request->prodi_id ?? $request->m_prodi_id)
            ->where('kampus_id', $request->kampus_id)
            ->where('tahun_id', $request->tahun_akademik_id)
            ->where('kelas_id', $request->kelas_id)

            ->with(['biodata', 'prodi', 'program'])
            ->paginate(100);

        return Inertia::render('baa/pembagian-kelas/index', [
            'mahasiswa' => $mahasiswa,
            'kelas' => $kelas,
        ]);
    }

    public function kelasNull(Request $request)
    {
        $mahasiswa = Mahasiswa::whereIn('id', $request->mahasiswa_ids)
            ->update(
                ['kelas_id' => $request->kelas_id ?? null]
            );

        return response()->json([
            'message' => 'Kelas berhasil dihapus dari mahasiswa yang dipilih.',
            'status' => 'success',
        ]);

    }
}
