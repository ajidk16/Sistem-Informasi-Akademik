<?php

namespace App\Http\Controllers\Prodi;

use App\Http\Controllers\Controller;
use App\Models\MasterData\KaBaa\TahunAkademik;
use App\Models\MasterData\Mahasiswa\Mahasiswa;
use App\Models\Prodi\JadwalKuliah;
use App\Models\Trx\Khs;
use App\Models\Trx\Krs;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;

class KrsMahasiswaController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:prodi.krs-mahasiswa.index', only: ['index']),
            new Middleware('permission:prodi.krs-mahasiswa.create', only: ['store']),

        ];
    }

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
        // $roles = $user->role_name === 'MAHASISWA' ? $mahasiswa->id : $request->mahasiswa_id;

        return inertia('prodi/krs-mahasiswa/index', [
            'khs' => $khs,
            'krs' => $krs,
            'jadwal' => $jadwal,
            'mahasiswa_id' => $request->mahasiswa_id,
            'tahunAkademik' => $tahunAkademik,
            'tahun_id' => $tahun_id,
            'mahasiswa' => $mahasiswa,
        ]);
    }

    public function store(Request $request)
    {

        $data = $request->validate([
            'mahasiswa_id' => ['required', 'integer'],
            'tahun_akademik_id' => ['required'],
            'khs_id' => ['required', 'integer'],
            'jadwal_ids' => ['required', 'array', 'min:1'],
            'jadwal_ids.*' => ['integer'],
        ]);

        $mahasiswa = Mahasiswa::findOrFail($data['mahasiswa_id']);

        $khs = Khs::findOrFail($data['khs_id']);

        $ids = array_unique($data['jadwal_ids']);
        foreach ($ids as $jadwalId) {
            $jadwal = JadwalKuliah::with(['matakuliah', 'dosen'])->find($jadwalId);
            if (! $jadwal) {
                throw ValidationException::withMessages([
                    'message' => 'Jadwal kuliah dengan ID ' . $jadwalId . ' tidak ditemukan.',
                ]);
            }
            $mkId = $jadwal->matakuliah_id ?? $jadwal->getAttribute('matakuliah_id');
            if (! $mkId) {
                throw ValidationException::withMessages([
                    'message' => 'Matakuliah tidak ditemukan untuk jadwal dengan ID ' . $jadwalId . '.',
                ]);
            }

            Krs::updateOrCreate([
                'mahasiswa_id' => $mahasiswa->id,
                'tahun_akademik_id' => $data['tahun_akademik_id'],
                'mk_id' => $mkId,
                'jadwal_id' => $jadwal->id,
            ], [
                'khs_id' => $khs->id,
                'mk_kode' => $jadwal->mk_kode ?? optional($jadwal->matakuliah)->kode,
                'mk_nama' => $jadwal->nama ?? optional($jadwal->matakuliah)->nama,
                'sks' => $jadwal->sks ?? optional($jadwal->matakuliah)->sks_total ?? 0,
                'non_sks' => 0,
                'dosen_id' => $jadwal->dosen_id ?? 0,
                'harga_standar' => 0,
                'harga' => 0,
                'bayar' => 0,
                'tugas_1' => 0,
                'tugas_2' => 0,
                'tugas_3' => 0,
                'tugas_4' => 0,
                'tugas_5' => 0,
                'presensi' => 0,
                'jumlah_presensi' => 0,
                'uts' => 0,
                'uas' => 0,
                'responsi' => 0,
                'nilai_akhir' => 0,
                'grade_nilai' => null,
                'bobot_nilai' => 0,
                'nomor_sertifikat' => null,
                'cetak_sertifikat' => 0,
                'status_krs_id' => 1,
                'tinggi' => 0,
                'transkrip_dikti' => 0,
                'final' => 0,
                'setara' => 0,
                'mbkm' => 0,
                'catatan' => null,
                'sedang_remedial' => 0,
                'sedang_her' => 0,
                'sah' => 0,
                'koreksi' => 0,
                'created_by' => Auth::id(),
                'updated_by' => Auth::id(),
            ]);
        }

        return back();
    }
}
