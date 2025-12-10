<?php

namespace App\Http\Controllers\Prodi\Penjadwalan;

use App\Http\Controllers\Controller;
use App\Models\Prodi\JadwalKuliah;
use Illuminate\Http\Request;

class UtsController extends Controller
{
    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $jadwalKuliah = JadwalKuliah::with('dosen', 'matakuliah.masterMk', 'kelas',)
            ->where([
                'tahun_akademik_id' => $request->tahun_id,
                'fakultas_id' => $request->fakultas_id,
                'kampus_id' => $request->kampus_id,
                'prodi_id' => $request->prodi_id,
            ])
            ->orderBy('id', 'desc')
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();



        return inertia('prodi/penjadwalan/uts/index', [
            'jadwal_kuliah' => $jadwalKuliah,
            'currentPage' => $currentPage,
            'perPage' => $perPage
        ]);
    }
}
