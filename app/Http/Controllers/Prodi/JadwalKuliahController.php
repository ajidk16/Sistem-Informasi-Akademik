<?php

namespace App\Http\Controllers\Prodi;

use App\Http\Controllers\Controller;
use App\Http\Requests\Prodi\JadwalKuliahRequest;
use App\Models\MasterData\Fakultas;
use App\Models\MasterData\KaBaa\TahunAkademik;
use App\Models\MasterData\Kampus;
use App\Models\MasterData\Matakuliah\Kurikulum;
use App\Models\MasterData\Matakuliah\Matakuliah;
use App\Models\MasterData\Prodi;
use App\Models\MasterData\Program;
use App\Models\MasterData\Referensi\Hari;
use App\Models\MasterData\Referensi\LingkupKelas;
use App\Models\MasterData\Referensi\ModeKuliah;
use App\Models\MasterData\Ruang;
use App\Models\User;
use App\Repositories\Prodi\JadwalKuliahRepository;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class JadwalKuliahController extends Controller implements HasMiddleware
{
    protected $jadwalKuliahRepository;

    public static function middleware()
    {
        return [
            new Middleware('permission:prodi.jadwal-kuliah.index', only: ['index']),
            new Middleware('permission:prodi.jadwal-kuliah.create', only: ['create', 'store']),
            new Middleware('permission:prodi.jadwal-kuliah.update', only: ['edit', 'update']),
            new Middleware('permission:prodi.jadwal-kuliah.delete', only: ['delete']),
        ];
    }

    public function __construct(JadwalKuliahRepository $jadwalKuliahRepository)
    {
        $this->jadwalKuliahRepository = $jadwalKuliahRepository;
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $filters = $request->only(['tahun_akademik_id', 'prodi_id', 'program_id', 'kampus_id', 'kurikulum_id', 'hari_id']);

        $jadwalKuliah = $this->jadwalKuliahRepository->getJadwalKuliah($currentPage, $perPage, $filters);

        $tahun_id = TahunAkademik::select('id', 'nama_tahun_akademik')->get();
        $kampus = Kampus::select('id', 'kode', 'nama')->get();
        $prodi = Prodi::select('id', 'kode_prodi', 'nama_prodi')->get();
        $program = Program::select('id', 'kode', 'nama')->get();
        $kurikulum = Kurikulum::select('id', 'kode', 'nama')->get();
        $hari = Hari::select('id', 'nama')->get();
        $fakultas = Fakultas::select('id', 'kode_fakultas', 'nama_fakultas')->get();

        return inertia('prodi/jadwal-kuliah/index', [
            'jadwalKuliah' => $jadwalKuliah,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
            'tahun_id' => $tahun_id,
            'kampus' => $kampus,
            'prodi' => $prodi,
            'program' => $program,
            'kurikulum' => $kurikulum,
            'hari' => $hari,
            'fakultas' => $fakultas,
        ]);
    }

    public function create()
    {
        $tahun_akademik = getTahunAkademik();
        $prodi = getProdi();
        $program = getProgram();
        $kampus = getKampus();
        $kelas = getKelas();
        $matkul = getMatakuliah();
        $kurikulum = getKurikulum();
        $lingkup_kelas = LingkupKelas::select('id', 'nama')->get();
        $mode_kuliah = ModeKuliah::select('id', 'nama')->get();
        $dosen = User::whereRelation('userRoles', 'name', 'DOSEN')->select('id', 'username', 'name')->get();
        $hari = Hari::select('id', 'nama')->get();
        $ruang = Ruang::select('id', 'kode', 'nama')->get();
        $fakultas = Fakultas::select('id', 'kode_fakultas', 'nama_fakultas')->get();

        return inertia('prodi/jadwal-kuliah/create', [
            'tahun_akademik' => $tahun_akademik,
            'prodi' => $prodi,
            'program' => $program,
            'kampus' => $kampus,
            'kelas' => $kelas,
            'matkul' => $matkul,
            'kurikulum' => $kurikulum,
            'lingkup_kelas' => $lingkup_kelas,
            'mode_kuliah' => $mode_kuliah,
            'dosen' => $dosen,
            'hari' => $hari,
            'ruang' => $ruang,
            'fakultas' => $fakultas,
        ]);
    }

    public function store(JadwalKuliahRequest $request)
    {
        $validatedData = $request->validated();
        $matkulId = Matakuliah::findOrFail($validatedData['matakuliah_id']);

        if (!$matkulId) {
            throw new \Exception('Matakuliah tidak ditemukan');
        }


        $request->validate([
            'sks' => 'required|integer|min:1|max:' . $matkulId->sks_total,
        ]);

        $this->jadwalKuliahRepository->createJadwalKuliah($validatedData);

        return back();
    }

    public function edit($id)
    {
        $jadwalKuliah = $this->jadwalKuliahRepository->findJadwalKuliahById($id);
        $tahun_akademik = getTahunAkademik();
        $prodi = getProdi();
        $program = getProgram();
        $kampus = getKampus();
        $kelas = getKelas();
        $matkul = getMatakuliah();
        $kurikulum = getKurikulum();
        $lingkup_kelas = LingkupKelas::select('id', 'nama')->get();
        $mode_kuliah = ModeKuliah::select('id', 'nama')->get();
        $dosen = User::whereRelation('userRoles', 'name', 'DOSEN')->select('id', 'username', 'name')->get();
        $hari = Hari::select('id', 'nama')->get();
        $ruang = Ruang::select('id', 'kode', 'nama')->get();
        $fakultas = Fakultas::select('id', 'kode_fakultas', 'nama_fakultas')->get();

        return inertia('prodi/jadwal-kuliah/edit', [
            'jadwalKuliah' => $jadwalKuliah,
            'tahun_akademik' => $tahun_akademik,
            'prodi' => $prodi,
            'program' => $program,
            'kampus' => $kampus,
            'kelas' => $kelas,
            'matkul' => $matkul,
            'kurikulum' => $kurikulum,
            'lingkup_kelas' => $lingkup_kelas,
            'mode_kuliah' => $mode_kuliah,
            'dosen' => $dosen,
            'hari' => $hari,
            'ruang' => $ruang,
            'fakultas' => $fakultas,
        ]);
    }

    public function update(JadwalKuliahRequest $request, $id)
    {
        $validatedData = $request->validated();

        $matkulId = Matakuliah::findOrFail($validatedData['matakuliah_id']);

        if (!$matkulId) {
            throw new \Exception('Matakuliah tidak ditemukan');
        }


        $request->validate([
            'sks' => 'required|integer|min:1|max:' . $matkulId->sks_total,
        ]);


        $this->jadwalKuliahRepository->updateJadwalKuliah($id, $validatedData);

        return back();
    }
}
