<?php

namespace App\Http\Controllers\Mahasiswa;

use App\Http\Controllers\Controller;
use App\Models\MasterData\Mahasiswa\Mahasiswa;
use App\Models\Trx\Khs;
use App\Models\Trx\Krs;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class NilaiSemesterController extends Controller
{
    public function index(Request $request)
    {
        $tahun_id = Khs::with('tahunAkademik')->where('mahasiswa_id', $request->mahasiswa_id)->get();

        $user = Auth::user();
        $mahasiswa = Mahasiswa::with('program', 'prodi', 'status_awal')->where('user_id', $user->id)->first();
        $roles = $user->role_name === 'MAHASISWA' ? $mahasiswa->id : $request->mahasiswa_id;

        $krs = Krs::with(['khs', 'dosen', 'jadwal.kelas', 'jadwal.program', 'mk', 'mahasiswa', 'presensiMahasiswa'])
            ->where(['mahasiswa_id' => $roles, 'tahun_akademik_id' => $request->tahun_id])
            ->get();

        return inertia('mahasiswa/nilai-semester/index', [
            'tahun_id' => $tahun_id,
            'roles' => $roles,
            'krs' => $krs,
            'mahasiswa' => $mahasiswa,
            'user' => $user
        ]);
    }
}
