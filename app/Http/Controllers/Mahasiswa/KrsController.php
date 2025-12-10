<?php

namespace App\Http\Controllers\Mahasiswa;

use App\Http\Controllers\Controller;
use App\Models\MasterData\KaBaa\TahunAkademik;
use App\Models\MasterData\Mahasiswa\Mahasiswa;
use App\Models\Prodi\JadwalKuliah;
use App\Models\Trx\Khs;
use App\Models\Trx\Krs;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class KrsController extends Controller
{
    public function index(Request $request)
    {
        $khs = Khs::where('mahasiswa_id', $request->mahasiswa_id)
            ->where('tahun_akademik_id', $request->tahun_akademik_id)
            ->with(['mahasiswa', 'status', 'prodi', 'program', 'tahunAkademik'])
            ->first();

        $tahunAkademik = TahunAkademik::orderBy('tahun', 'desc')->get();

        $krs = Krs::where('mahasiswa_id', $request->mahasiswa_id)
            ->where('tahun_akademik_id', $request->tahun_akademik_id)
            ->with(['mahasiswa', 'dosen', 'jadwal.ruang', 'jadwal.hari', 'mk'])
            ->get();
        $jadwal = collect();
        if ($request->filled(['mahasiswa_id', 'tahun_akademik_id'])) {
            $query = JadwalKuliah::query()
                ->withCount('jumlahMahasiswa')
                //                ->whereNotIn('id', $krs->pluck('jadwal_id')->filter())
                ->with(['matakuliah', 'dosen', 'hari', 'ruang', 'kelas'])
                ->where('tahun_akademik_id', $request->tahun_akademik_id);

            $jadwal = $query->get();
        }

        $tahun_id = Khs::with('tahunAkademik')->where('mahasiswa_id', $request->mahasiswa_id)->get();
        $user = Auth::user();
        $mahasiswa = Mahasiswa::where('user_id', $user->id)->first();

        return inertia('mahasiswa/krs/index', [
            'khs' => $khs,
            'krs' => $krs,
            'jadwal' => $jadwal,
            'mahasiswa_id' => $request->mahasiswa_id,
            'tahunAkademik' => $tahunAkademik,
            'tahun_id' => $tahun_id,
            'mahasiswa' => $mahasiswa,
            'user' => $user,
        ]);
    }
}
