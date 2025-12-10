<?php

namespace App\Http\Controllers\Mahasiswa;

use App\Http\Controllers\Controller;
use App\Models\MasterData\Mahasiswa\Mahasiswa;
use App\Models\Prodi\JadwalMengajar;
use App\Models\Trx\Khs;
use App\Models\Trx\Krs;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Auth;

class PresensiMahasiswaController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:mahasiswa.presensi_mahasiswa.index', only: ['index', 'isiDaftarHadir']),
            // new Middleware('permission:mahasiswa.presensi_mahasiswa.create', only: ['create', 'store']),
            // new Middleware('permission:mahasiswa.presensi_mahasiswa.update', only: ['edit', 'update']),
        ];
    }

    public function index(Request $request)
    {
        $tahun_id = Khs::with('tahunAkademik')->where('mahasiswa_id', $request->mahasiswa_id)->get();

        $user = Auth::user();
        $mahasiswa = Mahasiswa::where('user_id', $user->id)->first();
        $roles = $user->role_name === 'MAHASISWA' ? $mahasiswa->id : $request->mahasiswa_id;


        // dd($roles, $mahasiswa);

        $krs = Krs::with(['khs', 'dosen', 'jadwal.kelas', 'jadwal.program', 'mk', 'mahasiswa', 'presensiMahasiswa'])
            ->where(['mahasiswa_id' => $roles, 'tahun_akademik_id' => $request->tahun_id])
            ->get();

        return inertia('mahasiswa/presensi-mahasiswa/index', [
            'tahun_id' => $tahun_id,
            'krs' => $krs,
            'user' => $user,
            'mahasiswa' => $mahasiswa,
        ]);
    }

    public function isiDaftarHadir($id)
    {
        $id = decode($id);

        $krs = Krs::with('jadwal')->findOrFail($id);


        $jadwalMengajar = JadwalMengajar::with(['jadwalKuliah', 'dosen', 'presensiMahasiswa.jenisPresensi'])
            ->where('jadwal_kuliah_id', $krs->jadwal_id)
            ->get();

        return inertia('mahasiswa/presensi-mahasiswa/isi-daftar-hadir/index', [
            'id' => $id,
            'jadwal_mengajar' => $jadwalMengajar,
            'krs' => $krs
        ]);
    }

    public function Absensi(Request $request)
    {
        dd($request->all());
    }
}
