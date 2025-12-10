<?php

namespace App\Http\Controllers\MasterData;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\Mahasiswa\AlamatMenetapRequest;
use App\Http\Requests\MasterData\Mahasiswa\OrangTuaRequest;
use App\Http\Requests\MasterData\Mahasiswa\UpdatePribadiRequest;
use App\Models\MasterData\Fakultas;
use App\Models\MasterData\Kampus;
use App\Models\MasterData\Mahasiswa\Biodata;
use App\Models\MasterData\Mahasiswa\BiodataAsalSekolah;
use App\Models\MasterData\Mahasiswa\BiodataKantor;
use App\Models\MasterData\Mahasiswa\BiodataMenetap;
use App\Models\MasterData\Mahasiswa\BiodataOrangTua;
use App\Models\MasterData\Mahasiswa\Mahasiswa;
use App\Models\MasterData\Prodi;
use App\Models\MasterData\Referensi\JurusanSekolah;
use App\Models\MasterData\Referensi\Kabupaten;
use App\Models\MasterData\Referensi\Kecamatan;
use App\Models\MasterData\Referensi\Kelurahan;
use App\Models\MasterData\Referensi\StatusMahasiswa;
use App\Models\Pmb\BiodataRekening;
use App\Models\Pmb\Sekolah;
use App\Models\Prodi\KegiatanAkademik\Presensi;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class MainMahasiswaController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.mahasiswa.index', only: ['index']),
            // new Middleware('permission:master-data.mahasiswa.create', only: ['create', 'store']),
            new Middleware('permission:master-data.mahasiswa.update', only: ['edit', 'update']),
        ];
    }

    public function index(Request $request)
    {
        $statusMahasiswa = StatusMahasiswa::select('id', 'kode', 'nama')->get();
        $prodi = Prodi::select('id', 'nama_prodi', 'kode_prodi')->get();
        $kampus = Kampus::select('id', 'kode', 'nama')->get();
        $fakultas = Fakultas::select('id', 'kode_fakultas', 'nama_fakultas')->get();

        $query = Mahasiswa::with([
            'prodi',
            'biodata',
        ])->where([
            'prodi_id' => $request->prodi_id,
            'kampus_id' => $request->kampus_id,
            'fakultas_id' => $request->fakultas_id,
            'status_mahasiswa_id' => $request->status_mhs_id
        ]);

        $mahasiswa = $query->paginate($request->input('per_page', 10), ['*'], 'page', $request->input('page', 1));

        return inertia('master-data/mahasiswa/index', [
            'status_mhs_id' => $statusMahasiswa,
            'prodi' => $prodi,
            'kampus' => $kampus,
            'fakultas' => $fakultas,
            'mahasiswa' => $mahasiswa,
        ]);
    }

    public function pribadi($id)
    {

        $mahasiswa = Mahasiswa::with('biodata', 'prodi', 'program', 'status_awal')->findOrFail($id);
        $biodata = Biodata::findOrFail($mahasiswa->pmb_id);

        return inertia('master-data/mahasiswa/edit/pribadi/index', [
            'mahasiswa' => $mahasiswa,
            'biodata' => $biodata,
            'agama' => getAgama(),
            'negara' => getNegara(),
            'provinsi' => getProvinsi(),
        ]);
    }

    public function orangTua($id)
    {
        $mahasiswa = Mahasiswa::with('biodata', 'prodi', 'program', 'status_awal')->findOrFail($id);

        $biodataOrangTua = BiodataOrangTua::where('biodata_id', $mahasiswa->pmb_id)->first();

        return inertia('master-data/mahasiswa/edit/orang-tua/index', [
            'mahasiswa' => $mahasiswa,
            'orangTua' => $biodataOrangTua,
            'agama' => getAgama(),
            'pekerjaan' => getPekerjaan(),
            'penghasilan' => getPenghasilan(),
            'pendidikan' => getPendidikan(),
            'negara' => getNegara(),
            'provinsi' => getProvinsi(),
        ]);
    }

    public function alamatMenetap($id)
    {
        $mahasiswa = Mahasiswa::with('biodata', 'prodi', 'program', 'status_awal')->findOrFail($id);

        $biodataMenetap = BiodataMenetap::where('biodata_id', $mahasiswa->pmb_id)->first();
        $biodataKantor = BiodataKantor::where('biodata_id', $mahasiswa->pmb_id)->first();

        return inertia('master-data/mahasiswa/edit/alamat/index', [
            'mahasiswa' => $mahasiswa,
            'negara' => getNegara(),
            'provinsi' => getProvinsi(),
            'tempat_tinggal' => getTempatTinggal(),
            'transportasi' => getTransportasi(),
            'biodata_menetap' => $biodataMenetap,
            'biodata_kantor' => $biodataKantor,
        ]);
    }

    public function asalSekolah($id)
    {
        $mahasiswa = Mahasiswa::with('biodata', 'prodi', 'program', 'status_awal')->findOrFail($id);
        $biodataAsalSekolah = BiodataAsalSekolah::where('biodata_id', $mahasiswa->pmb_id)->first();

        return inertia('master-data/mahasiswa/edit/asal-sekolah/index', [
            'mahasiswa' => $mahasiswa,
            'tahun_id' => getTahunAkademik(),
            'biodata_asal_sekolah' => $biodataAsalSekolah,
        ]);
    }

    public function asalPerguruanTinggi($id)
    {
        $mahasiswa = Mahasiswa::with('biodata', 'prodi', 'program', 'status_awal')->findOrFail($id);

        return inertia('master-data/mahasiswa/edit/asal-perguruan-tinggi/index', [
            'mahasiswa' => $mahasiswa,
        ]);
    }

    public function arsip($id)
    {
        $mahasiswa = Mahasiswa::with('biodata', 'prodi', 'program', 'status_awal')->findOrFail($id);

        return inertia('master-data/mahasiswa/edit/arsip/index', [
            'mahasiswa' => $mahasiswa,
        ]);
    }

    public function kegiatan(Request $request, $id)
    {
        $mahasiswa = Mahasiswa::with('biodata', 'prodi', 'program', 'status_awal')->findOrFail($id);

        $query = Presensi::with(['kegiatan.tahunAkademik', 'kegiatan.jenisAktivitas'])->where('peserta_id', $mahasiswa->nim);

        $kegiatan = $query->paginate($request->input('per_page', 10), ['*'], 'page', $request->input('page', 1));


        return inertia('master-data/mahasiswa/edit/kegiatan/index', [
            'mahasiswa' => $mahasiswa,
            'kegiatan' => $kegiatan,
        ]);
    }

    public function bank($id)
    {
        $mahasiswa = Mahasiswa::with('biodata', 'prodi', 'program', 'status_awal')->findOrFail($id);
        $bank = BiodataRekening::where('biodata_id', $mahasiswa->pmb_id)->first();

        return inertia('master-data/mahasiswa/edit/bank/index', [

            'mahasiswa' => $mahasiswa,
            'bank' => $bank,
        ]);
    }

    public function updatePribadi(UpdatePribadiRequest $request, $id)
    {
        $data = $request->validated();

        $biodata = Biodata::findOrFail($id);
        $biodata->update($data);

        $mahasiswa = Mahasiswa::where('pmb_id', $id)->firstOrFail();
        $mahasiswa->update([
            'nama' => $request->nama,
            'nama_panggilan' => $request->nama_panggilan,
        ]);

        return back();
    }

    public function updateOrangTua(OrangTuaRequest $request, $id)
    {

        $data = $request->validated();

        BiodataOrangTua::updateOrCreate([
            'biodata_id' => $id,
        ], $data);

        return back();
    }

    public function updateAlamatMenetap(AlamatMenetapRequest $request, $id)
    {
        $data = $request->validated();

        $biodataMenetap = [
            'jenis_tempat_tinggal_id' => $data['jenis_tempat_tinggal_id'],
            'alat_transportasi_id' => $data['alat_transportasi_id'],
            // 'nomor_kendaraan' => $data['nomor_kendaraan'],
            // 'jarak_dari_kampus' => $data['jarak_dari_kampus'],
            'negara' => $data['negara'],
            'province_id' => $data['province_id'],
            'kota' => $data['kota'],
            'kecamatan' => $data['kecamatan'],
            'kelurahan' => $data['kelurahan'],
            'alamat' => $data['alamat'],
            'rt' => $data['rt'],
            'rw' => $data['rw'],
            'kode_pos' => $data['kode_pos'],
            'biodata_id' => $id,
        ];

        DB::beginTransaction();
        try {
            BiodataMenetap::updateOrCreate(
                [
                    'biodata_id' => $id,
                ],
                $biodataMenetap
            );

            BiodataKantor::updateOrCreate(
                [
                    'biodata_id' => $id,
                ],
                [
                    'name' => $data['nama_kantor'],
                    'alamat' => $data['alamat_kantor'],
                    'rt' => $data['rt_kantor'],
                    'rw' => $data['rw_kantor'],
                    'province_id' => $data['provinsi_kantor'],
                    'kota_id' => $data['kota_kantor'],
                    'kecamatan_id' => $data['kecamatan_kantor'],
                    'desa_id' => $data['kelurahan_kantor'],
                    'kode_pos' => $data['kode_pos_kantor'],
                    'negara_id' => $data['negara_kantor'],
                    'phone' => $data['telepon_kantor'],
                    'biodata_id' => $id,
                    // 'status' => $data['status_kantor'],
                ]
            );
        } catch (\Throwable $th) {
            DB::rollBack();
            throw ValidationException::withMessages([
                'message' => 'Gagal menyimpan data : ' . $th->getMessage(),
            ]);
        }

        DB::commit();

        return back();
    }

    public function updateAsalSekolah(Request $request, $id)
    {
        $data = $request->validate([
            'sekolah_id' => 'required',
            'kode_jurusan' => 'required',
            'tahun_lulus' => 'required|integer',
            'nisn' => 'required|string|max:10',
            'nilai_sekolah' => 'required|numeric',
            'nps' => 'required|string|max:36',
            'nomor_ijazah' => 'nullable|string|max:36',
        ]);

        $sekolah = Sekolah::find($data['sekolah_id']);
        $data['jenis_sekolah'] = $sekolah->jenis_sekolah;

        BiodataAsalSekolah::updateOrCreate(
            [
                'biodata_id' => $id,
            ],
            $data
        );

        return back();
    }

    public function updateBank(Request $request, $id)
    {
        $data = $request->validate([
            'bank' => 'required|string|max:36',
            'nama_rekening' => 'required|string|max:100',
            'nomor_rekening' => 'required|string|max:36',
        ]);

        BiodataRekening::updateOrCreate(
            [
                'biodata_id' => $id,
            ],
            $data
        );

        return back();
    }

    public function getKabupaten($id)
    {

        $kabupaten = Kabupaten::select('id', 'name', 'province_id')->where('province_id', $id)->get();

        return response()->json($kabupaten);
    }

    public function getKecamatan($id)
    {
        $kecamatan = Kecamatan::select('id', 'name', 'regency_id')->where('regency_id', $id)->get();

        return response()->json($kecamatan);
    }

    public function getKelurahan($id)
    {
        $kelurahan = Kelurahan::select('id', 'name', 'district_id')->where('district_id', $id)->get();

        return response()->json($kelurahan);
    }

    public function cariSekolah(Request $request)
    {
        $perPage = $request->get('per_page', 50);
        $page = $request->get('page', 1);

        $sekolahQuery = Sekolah::whereAny(['jenis_sekolah', 'nama'], 'like', '%' . request('q') . '%')
            ->whereNotNull('jenis_sekolah')
            ->where('jenis_sekolah', '!=', '')
            ->orderBy('nama');
        $total = $sekolahQuery->count();
        $sekolah = $sekolahQuery->skip(($page - 1) * $perPage)->take($perPage)->get();

        $transformedData = $sekolah->map(function ($sek) {
            return [
                'id' => $sek->id,
                'nama' => "{$sek->nama} - {$sek->jenis_sekolah}",
            ];
        });

        return response()->json([
            'data' => $transformedData,
            'has_more' => ($page * $perPage) < $total,
            'total' => $total,
            'current_page' => $page,
        ]);
    }

    public function cariJurusanSekolah(Request $request)
    {
        $perPage = $request->get('per_page', 50);
        $page = $request->get('page', 1);

        $jurusanQuery = JurusanSekolah::whereAny(['kode', 'nama'], 'like', '%' . request('q') . '%')->orderBy('nama');
        $total = $jurusanQuery->count();
        $jurusan = $jurusanQuery->skip(($page - 1) * $perPage)->take($perPage)->get();

        $transformedData = $jurusan->map(function ($jur) {
            return [
                'id' => $jur->id,
                'nama' => "{$jur->kode} - {$jur->nama}",
            ];
        });

        return response()->json([
            'data' => $transformedData,
            'has_more' => ($page * $perPage) < $total,
            'total' => $total,
            'current_page' => $page,
        ]);
    }
}
