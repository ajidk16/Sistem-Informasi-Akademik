<?php

namespace App\Http\Controllers\Baa;

use App\Exports\Baa\MahasiswaBaruExport;
use App\Http\Controllers\Controller;
use App\Models\KaPmb\SetupPmb\FormulirPmb;
use App\Models\MasterData\KaBaa\TahunAkademik;
use App\Models\MasterData\Mahasiswa\Mahasiswa;
use App\Models\MasterData\Prodi;
use App\Models\MasterData\Referensi\StatusMahasiswa;
use App\Models\Pmb\FormulirPmb as PmbFormulirPmb;
use App\Models\Trx\Khs;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Maatwebsite\Excel\Facades\Excel;
use Spatie\Permission\Models\Role;

class MahasiswaBaruController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:baa.mahasiswa-baru.index', only: ['index']),
            new Middleware('permission:baa.mahasiswa-baru.create', only: ['create', 'store']),
            new Middleware('permission:baa.mahasiswa-baru.update', only: ['edit', 'update']),
            new Middleware('permission:baa.mahasiswa-baru.delete', only: ['destroy']),
        ];
    }

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);
        $formulir = FormulirPmb::active()->get();

        $prodi = getProdi();
        $kampus = getKampus();
        $program = getProgram();
        $pmb = PmbFormulirPmb::when(request()->kampus_id, fn($query) => $query->where('kampus_id', request()->kampus_id))
            ->where('prodi_id', request()->prodi_id)
            ->when(request()->program_id, fn($query) => $query->where('program_id', request()->program_id))
            ->where('setup_pmb_formulir_id', request()->formulir_id)
            ->when(request()->search, fn($query) => $query->where('nama', 'like', '%' . request()->search . '%'))
            ->whereHas('prodi')
            ->with(['biodata', 'pembayaranFormulir', 'mahasiswa', 'prodi', 'program', 'status_awal', 'kampus'])
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('baa/mahasiswa-baru/index', [
            'formulir' => $formulir,
            'prodi' => $prodi,
            'kampus' => $kampus,
            'program' => $program,
            'pmb' => $pmb,
            'title' => 'Mahasiswa Baru',
            'description' => 'Kelola data mahasiswa baru',
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //       validasi tahun_akademik_id, kurikulum_id, prodi_id, program_id
        $request->validate([
            'tahun_akademik_id' => 'required|exists:m_tahun_akademik,id',
            'kurikulum_id' => 'required|exists:m_kurikulum,id',
            'id' => 'required|exists:pmb_formulir,id',
        ]);
        DB::beginTransaction();
        try {
            $pmb = PmbFormulirPmb::with('biodata')->findOrFail($request->id);
            $prodi = Prodi::findOrFail($pmb->prodi_id);
            $tahunNIM = TahunAkademik::findOrFail($request->tahun_akademik_id);
            $mhsw = [
                'prodi_id' => $pmb->prodi_id,
                'program_id' => $pmb->program_id,
                'status_awal_id' => $pmb->jenis_pendaftar_id,
            ];
            $nextNIM = getNextNIM($tahunNIM->tahun, $mhsw);
            // cek role MAHASISWA
            $role = Role::where('name', 'MAHASISWA')->first();
            if (! $role) {
                Role::create(['name' => 'MAHASISWA']);
            }

            $user = User::updateOrCreate([
                'username' => $pmb->noaplikan,
                'email' => $pmb->biodata->email,
            ], [
                'username' => $nextNIM,
                'name' => $pmb->biodata->nama,
                'email' => $pmb->biodata->email,
                'password' => bcrypt($nextNIM),
                'status' => 1,

            ]);
            $user->assignRole('MAHASISWA');
            $status_mahasiswa = StatusMahasiswa::where('nama', 'AKTIF')->first();
            if (! $status_mahasiswa) {
                throw new \Exception('Status mahasiswa baru tidak ditemukan.');
            }

            $mahasiswa = Mahasiswa::create([
                'nim' => $nextNIM,
                'pmb_id' => $pmb->id,
                'nama' => $pmb->biodata->nama,
                'biodata_id' => $pmb->biodata_id,
                'prodi_id' => $pmb->prodi_id,
                'fakultas_id' =>  $prodi->fakultas_id,
                'program_id' => $pmb->program_id,
                'jalur_masuk_id' => $pmb->jalur_masuk_id,
                'jenis_pembiayaan_id' => $pmb->jenis_pembiayaan_id,
                'biaya_studi_id' => $pmb->sumber_biaya_studi_id,
                'status_awal_id' => $pmb->jenis_pendaftar_id,
                'status_mahasiswa_id' => $status_mahasiswa->id, // status mahasiswa baru
                'status_kelompok_id' => $pmb->kelompok_id, // status kelompok baru
                'kampus_id' => $pmb->kampus_id,
                'kurikulum_id' => $request->kurikulum_id,
                'tahun_id' => $request->tahun_akademik_id,
                'created_by' => auth()->user()->id,
                'user_id' => $user->id,
            ]);
            Khs::create([
                'tahun_akademik_id' => $request->tahun_akademik_id,
                'fakultas_id' => $prodi->fakultas_id,
                'program_id' => $pmb->program_id,
                'prodi_id' => $pmb->prodi_id,
                'mahasiswa_id' => $mahasiswa->id,
                'status_mahasiswa_id' => $mahasiswa->status_mahasiswa_id, // status mahasiswa baru
                'status_kelompok_id' => $mahasiswa->status_kelompok_id, // status kelompok baru
                'sesi' => 0,
                'maxsks' => 0,
                'sks' => 0,
                'sks_setara' => 0,
                'jumlah_sks' => 0,
                'total_sks' => 0,
                'jumlah_mk' => 0,
                'jumlah_mk_setara' => 0,
                'jumlah_mk_semester' => 0,
                'total_mk' => 0,
                'ips' => 0.00,
                'ipk' => 0.00,
                'bipot_id' => 0, // belum ada bipot
                'biaya' => 0, // belum ada biaya
                'potongan' => 0, // belum ada potongan
                'bayar' => 0, // belum ada bayar
                'tarik' => 0, // belum ada tarik
                'jumlah_lain' => 0, // belum ada jumlah lain
                'cetak_krs' => 0, // belum ada cetak krs
                'cetak' => 0, // belum ada cetak
                'cetak_uts' => 0, // belum ada cetak uts
                'cetak_uas' => 0, // belum ada cetak uas
                'keterangan' => '',
                'created_by' => auth()->user()->id,
            ]);
            DB::commit();

            return to_route('baa.mahasiswa-baru.index')->with('success', 'Data mahasiswa baru berhasil disimpan. NIM: ' . $nextNIM);
        } catch (\Throwable $th) {
            DB::rollBack();
            throw ValidationException::withMessages([
                'message' => 'Gagal menyimpan data mahasiswa baru: ' . $th->getMessage(),
            ]);
        }
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $pmb = PmbFormulirPmb::with('biodata', 'prodi', 'program', 'status_awal')->findOrFail($id);
        $tahun_akademik = getTahunAkademik();
        $kurikulum = getKurikulum();

        return inertia('baa/mahasiswa-baru/edit', [
            'title' => 'Edit Mahasiswa Baru',
            'description' => 'Ubah data mahasiswa baru',
            'mahasiswaBaruId' => $id,
            'pmb' => $pmb,
            'tahun_akademik' => $tahun_akademik,
            'kurikulum' => $kurikulum,
        ]);
    }

    public function export(Request $request)
    {
        return Excel::download(new MahasiswaBaruExport($request), 'Mahasiswa-Baru.xlsx');
    }
}
