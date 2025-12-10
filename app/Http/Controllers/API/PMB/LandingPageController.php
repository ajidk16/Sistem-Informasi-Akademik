<?php

namespace App\Http\Controllers\API\PMB;

use App\Helpers\ResponseFormatter;
use App\Http\Controllers\Controller;
use App\Jobs\Authentication\VerifikasiEmailJob;
use App\Mail\Authentication\VerifikasiEmail;
use App\Models\MasterData\Mahasiswa\Biodata;
use App\Models\Pmb\FormulirPmb;
use App\Models\User;
use Carbon\Carbon;
use Dedoc\Scramble\Attributes\Group;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Spatie\Permission\Models\Role;
use Illuminate\Support\Facades\Validator;
#[Group('Landing Page PMB')]
class LandingPageController extends Controller
{
    /**
     * Jenjang Pendidikan.
     *
     * Jenjang.
     */
    public function jenjang(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $page = (int) $request->get('page', 1);
        $sort = $request->get('sort', 'created_at');
        $direction = $request->get('direction', 'asc');

        $query = DB::table('m_jenjang')
            ->select('id', 'kode', 'nama');

        // Hitung total record
        $total = $query->count();

        // Ambil data sesuai halaman
        $data = $query
            ->forPage($page, $perPage)
            ->get();
        // Buat array pagination
        $pagination = [
            'total_pages' => (int) ceil($total / $perPage),
            'total_record' => $total,
            'current_page' => $page,
            'per_page' => $perPage,
            'sort' => "$sort $direction",
        ];

        return ResponseFormatter::paginated($data, $pagination);
    }
    /**
     * Agama.
     *
     * Jenjang.
     */
    public function agama(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $page = (int) $request->get('page', 1);
        $sort = $request->get('sort', 'created_at');
        $direction = $request->get('direction', 'asc');

        $query = DB::table('m_agama')
            ->select('id', 'kode', 'nama');

        // Hitung total record
        $total = $query->count();

        // Ambil data sesuai halaman
        $data = $query
            ->forPage($page, $perPage)
            ->get();
        // Buat array pagination
        $pagination = [
            'total_pages' => (int) ceil($total / $perPage),
            'total_record' => $total,
            'current_page' => $page,
            'per_page' => $perPage,
            'sort' => "$sort $direction",
        ];

        return ResponseFormatter::paginated($data, $pagination);
    }
    /**
     * Provinsi.
     *
     * Jenjang.
     */
    public function provinsi(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $name = $request->get('name');
        $page = (int) $request->get('page', 1);
        $sort = $request->get('sort', 'created_at');
        $direction = $request->get('direction', 'asc');

        $query = DB::table('m_provinsi')
            ->where('name','like','%'.$name.'%')
            ->select('id', 'name');

        // Hitung total record
        $total = $query->count();

        // Ambil data sesuai halaman
        $data = $query
            ->forPage($page, $perPage)
            ->get();
        // Buat array pagination
        $pagination = [
            'total_pages' => (int) ceil($total / $perPage),
            'total_record' => $total,
            'current_page' => $page,
            'per_page' => $perPage,
            'sort' => "$sort $direction",
        ];

        return ResponseFormatter::paginated($data, $pagination);
    }

    /**
     * Kota / Kabupaten.
     *
     * Jenjang.
     */
    public function kabupaten(Request $request)
    {
        $provinsi_id = $request->get('provinsi_id');
        $name = $request->get('name');

        $perPage = $request->get('per_page', 10);
        $page = (int) $request->get('page', 1);
        $sort = $request->get('sort', 'created_at');
        $direction = $request->get('direction', 'asc');

        $query = DB::table('m_kabupaten')
            ->where('province_id', $provinsi_id)
            ->where('name','like','%'.$name.'%')
            ->select('id', 'name');

        // Hitung total record
        $total = $query->count();

        // Ambil data sesuai halaman
        $data = $query
            ->forPage($page, $perPage)
            ->get();
        // Buat array pagination
        $pagination = [
            'total_pages' => (int) ceil($total / $perPage),
            'total_record' => $total,
            'current_page' => $page,
            'per_page' => $perPage,
            'sort' => "$sort $direction",
        ];

        return ResponseFormatter::paginated($data, $pagination);
    }

    /**
     * Kecamatan.
     *
     * .
     */
    public function kecamatan(Request $request)
    {
        $kabupaten_id = $request->get('kabupaten_id');
        $name = $request->get('name');
        $perPage = $request->get('per_page', 10);
        $page = (int) $request->get('page', 1);
        $sort = $request->get('sort', 'created_at');
        $direction = $request->get('direction', 'asc');

        $query = DB::table('m_kecamatan')
            ->where('regency_id', $kabupaten_id)
            ->where('name','like','%'.$name.'%')

            ->select('id', 'name');

        // Hitung total record
        $total = $query->count();

        // Ambil data sesuai halaman
        $data = $query
            ->forPage($page, $perPage)
            ->get();
        // Buat array pagination
        $pagination = [
            'total_pages' => (int) ceil($total / $perPage),
            'total_record' => $total,
            'current_page' => $page,
            'per_page' => $perPage,
            'sort' => "$sort $direction",
        ];

        return ResponseFormatter::paginated($data, $pagination);
    }

    /**
     * Kelurahan.
     *
     * Jenjang.
     */
    public function kelurahan(Request $request)
    {
        $kecamatan = $request->get('kecamatan_id');
        $name = $request->get('name');
        $perPage = $request->get('per_page', 10);
        $page = (int) $request->get('page', 1);
        $sort = $request->get('sort', 'created_at');
        $direction = $request->get('direction', 'asc');

        $query = DB::table('m_kelurahan')
            ->where('district_id', $kecamatan)
            ->where('name','like','%'.$name.'%')
            ->select('id', 'name');

        // Hitung total record
        $total = $query->count();

        // Ambil data sesuai halaman
        $data = $query
            ->forPage($page, $perPage)
            ->get();
        // Buat array pagination
        $pagination = [
            'total_pages' => (int) ceil($total / $perPage),
            'total_record' => $total,
            'current_page' => $page,
            'per_page' => $perPage,
            'sort' => "$sort $direction",
        ];

        return ResponseFormatter::paginated($data, $pagination);
    }

    /**
     * Status Sipil.
     *
     * Jenjang.
     */
    public function statusSipil(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $page = (int) $request->get('page', 1);
        $sort = $request->get('sort', 'created_at');
        $direction = $request->get('direction', 'asc');

        $query = DB::table('m_status_sipil')
            ->select('id', 'kode', 'name');

        // Hitung total record
        $total = $query->count();

        // Ambil data sesuai halaman
        $data = $query
            ->forPage($page, $perPage)
            ->get();
        // Buat array pagination
        $pagination = [
            'total_pages' => (int) ceil($total / $perPage),
            'total_record' => $total,
            'current_page' => $page,
            'per_page' => $perPage,
            'sort' => "$sort $direction",
        ];

        return ResponseFormatter::paginated($data, $pagination);
    }

    /**
     * Ukuran Baju.
     *
     * Jenjang.
     */
    public function ukuranBaju(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $page = (int) $request->get('page', 1);
        $sort = $request->get('sort', 'created_at');
        $direction = $request->get('direction', 'asc');

        $query = DB::table('m_ukuran_baju')
            ->select('id', 'kode', 'name');

        // Hitung total record
        $total = $query->count();

        // Ambil data sesuai halaman
        $data = $query
            ->forPage($page, $perPage)
            ->get();
        // Buat array pagination
        $pagination = [
            'total_pages' => (int) ceil($total / $perPage),
            'total_record' => $total,
            'current_page' => $page,
            'per_page' => $perPage,
            'sort' => "$sort $direction",
        ];

        return ResponseFormatter::paginated($data, $pagination);
    }

    /**
     * Jalur Masuk.
     *
     * Jenjang.
     */
    public function jalurMasuk(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $page = (int) $request->get('page', 1);
        $sort = $request->get('sort', 'created_at');
        $direction = $request->get('direction', 'asc');

        $query = DB::table('m_referensi_jalur_masuk')
            ->select('id', 'status', 'name');

        // Hitung total record
        $total = $query->count();

        // Ambil data sesuai halaman
        $data = $query
            ->forPage($page, $perPage)
            ->get();
        // Buat array pagination
        $pagination = [
            'total_pages' => (int) ceil($total / $perPage),
            'total_record' => $total,
            'current_page' => $page,
            'per_page' => $perPage,
            'sort' => "$sort $direction",
        ];

        return ResponseFormatter::paginated($data, $pagination);
    }
    /**
     * Program Studi.
     *
     * prodi.
     */

    public function program_studi(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $page = (int) $request->get('page', 1);
        $sort = $request->get('sort', 'created_at');
        $direction = $request->get('direction', 'asc');

        $query = DB::table('m_prodi')
            ->select('m_prodi.*')
            ->when($request->jenjang_id, function ($q) use ($request) {
                return $q->where('m_prodi.jenjang', $request->jenjang_id);
            })
            ->groupBy('m_prodi.id');
        //            ->having('formulir_count', '>', 0);

        // Hitung total data yang memenuhi syarat
        $total = $query->count();

        // Ambil data sesuai halaman
        $data = $query
            ->forPage($page, $perPage)
            ->get();

        // Tambahkan data jenjang ke setiap item
        foreach ($data as $item) {
            $item->jenjang = DB::table('m_jenjang')->where('kode', $item->jenjang)->first();
            //            $item->count = $item->formulir_count;
        }
        // Buat array pagination
        $pagination = [
            'total_pages' => (int) ceil($total / $perPage),
            'total_record' => $total,
            'current_page' => $page,
            'per_page' => $perPage,
            'sort' => "$sort $direction",
        ];

        return ResponseFormatter::paginated($data, $pagination);
    }

    /**
     * Program Studi Detail.
     *
     * prodi.
     */

    public function prodiDetail(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $page = (int) $request->get('page', 1);
        $sort = $request->get('sort', 'created_at');
        $direction = $request->get('direction', 'asc');

        $query = DB::table('m_prodi');
        $query->when($request->jenjang_id, function ($q) use ($request) {
            return $q->where('jenjang', $request->jenjang_id);
        })->where('id', $request->prodi_id);

        $total = $query->count();

        // Ambil data sesuai halaman
        $data = $query
            ->forPage($page, $perPage)
            ->first();

        // Buat array pagination
        $pagination = [
            'total_pages' => (int) ceil($total / $perPage),
            'total_record' => $total,
            'current_page' => $page,
            'per_page' => $perPage,
            'sort' => "$sort $direction",
        ];

        return ResponseFormatter::paginated($data, $pagination);
    }

    /**
     * Program Kuliah.
     *
     * program.
     */

    public function sistem_kuliah(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $page = (int) $request->get('page', 1);
        $sort = $request->get('sort', 'created_at');
        $direction = $request->get('direction', 'asc');
        $query = DB::table('m_program')
            ->select('id', 'kode', 'nama');

        $total = $query->count();

        // Ambil data sesuai halaman
        $data = $query
            ->forPage($page, $perPage)
            ->get();
        // Buat array pagination
        $pagination = [
            'total_pages' => (int) ceil($total / $perPage),
            'total_record' => $total,
            'current_page' => $page,
            'per_page' => $perPage,
            'sort' => "$sort $direction",
        ];

        return ResponseFormatter::paginated($data, $pagination);
    }

    /**
     * Universitas.
     *
     * prodi.
     */
    public function universitas(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $page = (int) $request->get('page', 1);
        $sort = $request->get('sort', 'created_at');
        $direction = $request->get('direction', 'asc');
        $query = DB::table('universitas')->orderBy('created_at', 'desc');

        $total = $query->count();

        // Ambil data sesuai halaman
        $data = $query
            ->forPage($page, $perPage)
            ->first();
        // Buat array pagination
        $pagination = [
            'total_pages' => (int) ceil($total / $perPage),
            'total_record' => $total,
            'current_page' => $page,
            'per_page' => $perPage,
            'sort' => "$sort $direction",
        ];

        return ResponseFormatter::paginated($data, $pagination);
    }

    public function kelas()
    {
        return 'Kelas PMB';
    }

    /**
     * Kelompok.
     *
     * prodi.
     */
    public function kelompok(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $page = (int) $request->get('page', 1);
        $sort = $request->get('sort', 'created_at');
        $direction = $request->get('direction', 'asc');
        $query = DB::table('m_kelompok')->select('id', 'nama');

        $total = $query->count();

        // Ambil data sesuai halaman
        $data = $query
            ->forPage($page, $perPage)
            ->get();
        // Buat array pagination
        $pagination = [
            'total_pages' => (int) ceil($total / $perPage),
            'total_record' => $total,
            'current_page' => $page,
            'per_page' => $perPage,
            'sort' => "$sort $direction",
        ];

        return ResponseFormatter::paginated($data, $pagination);
    }

    /**
     * Setup Pmb Formulir.
     *
     * prodi.
     */

    public function setup_pmb_formulir(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $page = (int) $request->get('page', 1);
        $sort = $request->get('sort', 'created_at');
        $direction = $request->get('direction', 'asc');
        $query = DB::table('m_setup_formulir_pmb');
        $query->when($request->jenjang_id, function ($q) use ($request) {
            return $q->where('jenjang_id', $request->jenjang_id);
        })
//            ->when($request->prodi_id, function ($q) use ($request) {
//                return $q->where('prodi_id', $request->prodi_id);
//            })
            ->when($request->program_id, function ($q) use ($request) {
                return $q->where('program_id', $request->program_id);
            });
        $total = $query->count();

        // Ambil data sesuai halaman
        $data = $query
            ->forPage($page, $perPage)
            ->get();
        foreach ($data as $item) {
            $item->prasyarat = DB::table('m_setup_pmb_prasyarat')
                ->where('id', $item->prasyarat)
                ->first();
            $item->jenjang = DB::table('m_jenjang')
                ->where('id', $item->jenjang_id)
                ->first();
            $item->program = DB::table('m_program')
                ->where('id', $item->program_id)
                ->first();
            $item->gelombang = DB::table('m_setup_pmb_gelombang')
                ->where('id', $item->gelombang_id)
                ->first();
            //            $item->prodi = DB::table('m_prodi')
            //                ->where('id', $item->prodi_id)
            //                                // ->select('kode','nama')
            //                ->first();
        }
        // Buat array pagination
        $pagination = [
            'total_pages' => (int) ceil($total / $perPage),
            'total_record' => $total,
            'current_page' => $page,
            'per_page' => $perPage,
            'sort' => "$sort $direction",
        ];

        return ResponseFormatter::paginated($data, $pagination);
    }

    /**
     * Rekening Kampus.
     *
     * prodi.
     */

    public function rekeningKampus(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $page = (int) $request->get('page', 1);
        $sort = $request->get('sort', 'created_at');
        $direction = $request->get('direction', 'asc');

        $query = DB::table('m_rekening')
            ->select('id', 'kode', 'nama_rekening', 'nomor_rekening')
            ->where('kampus_id', $request->kampus_id);

        // Hitung total record
        $total = $query->count();

        // Ambil data sesuai halaman
        $data = $query
            ->forPage($page, $perPage)
            ->get();
        // Buat array pagination
        $pagination = [
            'total_pages' => (int) ceil($total / $perPage),
            'total_record' => $total,
            'current_page' => $page,
            'per_page' => $perPage,
            'sort' => "$sort $direction",
        ];

        return ResponseFormatter::paginated($data, $pagination);
    }
    /**
     * Sumber Biaya Studi.
     *
     * prodi.
     */
    public function sumberBiayaStudi(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $page = (int) $request->get('page', 1);
        $sort = $request->get('sort', 'created_at');
        $direction = $request->get('direction', 'asc');

        $query = DB::table('m_referensi_biaya_studi')
            ->select('id', 'kode', 'nama', 'beasiswa', 'status');

        // Hitung total record
        $total = $query->count();

        // Ambil data sesuai halaman
        $data = $query
            ->forPage($page, $perPage)
            ->get();
        // Buat array pagination
        $pagination = [
            'total_pages' => (int) ceil($total / $perPage),
            'total_record' => $total,
            'current_page' => $page,
            'per_page' => $perPage,
            'sort' => "$sort $direction",
        ];

        return ResponseFormatter::paginated($data, $pagination);
    }

    /**
     * Jenis Pembiayaan.
     *
     * prodi.
     */
    public function jenisPembiayaan(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $page = (int) $request->get('page', 1);
        $sort = $request->get('sort', 'created_at');
        $direction = $request->get('direction', 'asc');

        $query = DB::table('m_referensi_jenis_biaya')
            ->select('id',  'name', 'status');

        // Hitung total record
        $total = $query->count();

        // Ambil data sesuai halaman
        $data = $query
            ->forPage($page, $perPage)
            ->get();
        // Buat array pagination
        $pagination = [
            'total_pages' => (int) ceil($total / $perPage),
            'total_record' => $total,
            'current_page' => $page,
            'per_page' => $perPage,
            'sort' => "$sort $direction",
        ];

        return ResponseFormatter::paginated($data, $pagination);
    }

    /**
     * Sumber Informasi.
     *
     * prodi.
     */
    public function sumberInformasi(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $page = (int) $request->get('page', 1);
        $sort = $request->get('sort', 'created_at');
        $direction = $request->get('direction', 'asc');

        $query = DB::table('m_setup_pmb_sumber_informasi')
            ->select('id', 'kode','nama','catatan','status')
            ->where('nama', 'like', '%'.$request->get('search', '').'%')
            ;

        // Hitung total record
        $total = $query->count();

        // Ambil data sesuai halaman
        $data = $query
            ->forPage($page, $perPage)
            ->get();
        // Buat array pagination
        $pagination = [
            'total_pages' => (int) ceil($total / $perPage),
            'total_record' => $total,
            'current_page' => $page,
            'per_page' => $perPage,
            'sort' => "$sort $direction",
        ];

        return ResponseFormatter::paginated($data, $pagination);
    }

    /**
     * Prasyarat.
     *
     * prodi.
     */
    public function prasyarat(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $page = (int) $request->get('page', 1);
        $sort = $request->get('sort', 'created_at');
        $direction = $request->get('direction', 'asc');

        $query = DB::table('m_setup_pmb_prasyarat')
            ->select('id', 'urutan', 'nama', 'status')
            ->where('nama', 'like', '%'.$request->get('search', '').'%')
            ->orWhere('urutan', 'like', '%'.$request->get('search', '').'%');

        // Hitung total record
        $total = $query->count();

        // Ambil data sesuai halaman
        $data = $query
            ->forPage($page, $perPage)
            ->get();
        // Buat array pagination
        $pagination = [
            'total_pages' => (int) ceil($total / $perPage),
            'total_record' => $total,
            'current_page' => $page,
            'per_page' => $perPage,
            'sort' => "$sort $direction",
        ];

        return ResponseFormatter::paginated($data, $pagination);
    }

    /**
     * Negara.
     *
     * prodi.
     */
    public function negara(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $page = (int) $request->get('page', 1);
        $sort = $request->get('sort', 'created_at');
        $direction = $request->get('direction', 'asc');

        $query = DB::table('m_negara')
            ->select('id', 'kode', 'nama', 'status')
            ->where('nama', 'like', '%'.$request->get('search', '').'%')
            ->orWhere('kode', 'like', '%'.$request->get('search', '').'%');

        // Hitung total record
        $total = $query->count();

        // Ambil data sesuai halaman
        $data = $query
            ->forPage($page, $perPage)
            ->get();
        // Buat array pagination
        $pagination = [
            'total_pages' => (int) ceil($total / $perPage),
            'total_record' => $total,
            'current_page' => $page,
            'per_page' => $perPage,
            'sort' => "$sort $direction",
        ];

        return ResponseFormatter::paginated($data, $pagination);
    }

    /**
     * Negara Tambah.
     *
     * prodi.
     */
    public function negaraStore(Request $request)
    {
        $kode = $request->kode;
        if (! $kode) {
            return ResponseFormatter::error('Kode negara tidak boleh kosong', 400);
        }
        $negara = DB::table('m_negara')->where('kode', $kode)->first();
        if ($negara) {
            return ResponseFormatter::error('Negara dengan kode ini sudah ada', 400);
        }
        $nama = $request->nama;
        if (! $nama) {
            return ResponseFormatter::error('Nama negara tidak boleh kosong', 400);
        }
        $status = $request->status ?? 1; // Default status is 1 (active)
        $id = DB::table('m_negara')->insertGetId([
            'kode' => $kode,
            'nama' => $nama,
            'status' => $status,
            'created_by' => auth()->user()->id ?? 1, // Default to 1 if not authenticated
            'updated_by' => auth()->user()->id ?? 1, // Default to 1 if not authenticated
            'created_at' => now(),
            'updated_at' => now(),
        ]);
        $negara = DB::table('m_negara')->where('id', $id)->first();

        return ResponseFormatter::success($negara, 'Negara berhasil ditambahkan');
    }

    /**
     * Sekolah.
     *
     * prodi.
     */

    public function sekolah(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $page = (int) $request->get('page', 1);
        $sort = $request->get('sort', 'created_at');
        $direction = $request->get('direction', 'asc');

        $query = DB::table('m_referensi_sekolah')
            ->select('id', 'email', 'nama', 'status')
            ->where('nama', 'like', '%'.$request->get('search', '').'%');

        // Hitung total record
        $total = $query->count();

        // Ambil data sesuai halaman
        $data = $query
            ->forPage($page, $perPage)
            ->get();
        // Buat array pagination
        $pagination = [
            'total_pages' => (int) ceil($total / $perPage),
            'total_record' => $total,
            'current_page' => $page,
            'per_page' => $perPage,
            'sort' => "$sort $direction",
        ];

        return ResponseFormatter::paginated($data, $pagination);
    }

    /**
     * Sekolah Jenis.
     *
     * prodi.
     */

    public function sekolahJenis(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $page = (int) $request->get('page', 1);
        $sort = $request->get('sort', 'created_at');
        $direction = $request->get('direction', 'asc');

        $query = DB::table('m_referensi_jenis_sekolah')
            ->select('id', 'nama', 'status')
            ->where('nama', 'like', '%'.$request->get('search', '').'%');

        // Hitung total record
        $total = $query->count();

        // Ambil data sesuai halaman
        $data = $query
            ->forPage($page, $perPage)
            ->get();
        // Buat array pagination
        $pagination = [
            'total_pages' => (int) ceil($total / $perPage),
            'total_record' => $total,
            'current_page' => $page,
            'per_page' => $perPage,
            'sort' => "$sort $direction",
        ];

        return ResponseFormatter::paginated($data, $pagination);
    }

    /**
     * Sekolah Jurusan.
     *
     * prodi.
     */

    public function sekolahJurusan(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $page = (int) $request->get('page', 1);
        $sort = $request->get('sort', 'created_at');
        $direction = $request->get('direction', 'asc');

        $query = DB::table('m_referensi_jurusan_sekolah')
            // ->select('id', 'nama','status')
            ->where('nama', 'like', '%'.$request->get('search', '').'%');

        // Hitung total record
        $total = $query->count();

        // Ambil data sesuai halaman
        $data = $query
            ->forPage($page, $perPage)
            ->get();
        // Buat array pagination
        $pagination = [
            'total_pages' => (int) ceil($total / $perPage),
            'total_record' => $total,
            'current_page' => $page,
            'per_page' => $perPage,
            'sort' => "$sort $direction",
        ];

        return ResponseFormatter::paginated($data, $pagination);
    }

    /**
     * Status Awal.
     *
     * prodi.
     */

    public function statusAwal(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $page = (int) $request->get('page', 1);
        $sort = $request->get('sort', 'created_at');
        $direction = $request->get('direction', 'asc');

        $query = DB::table('m_setup_pmb_status_awal')
            // ->select('id', 'nama','status')
            ->where('nama', 'like', '%'.$request->get('search', '').'%');

        // Hitung total record
        $total = $query->count();

        // Ambil data sesuai halaman
        $data = $query
            ->forPage($page, $perPage)
            ->get();
        // Buat array pagination
        $pagination = [
            'total_pages' => (int) ceil($total / $perPage),
            'total_record' => $total,
            'current_page' => $page,
            'per_page' => $perPage,
            'sort' => "$sort $direction",
        ];

        return ResponseFormatter::paginated($data, $pagination);
    }

    /**
     * Kampus.
     *
     * prodi.
     */

    public function kampus(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $page = (int) $request->get('page', 1);
        $sort = $request->get('sort', 'created_at');
        $direction = $request->get('direction', 'asc');

        $query = DB::table('m_kampus')
            // ->select('id', 'nama','status')
            ->where('nama', 'like', '%'.$request->get('search', '').'%');

        // Hitung total record
        $total = $query->count();

        // Ambil data sesuai halaman
        $data = $query
            ->forPage($page, $perPage)
            ->get();
        foreach ($data as $item) {
            $item->rekening = DB::table('m_rekening')
                ->where('kampus_id', $item->id)
                ->get();
        }
        // Buat array pagination
        $pagination = [
            'total_pages' => (int) ceil($total / $perPage),
            'total_record' => $total,
            'current_page' => $page,
            'per_page' => $perPage,
            'sort' => "$sort $direction",
        ];

        return ResponseFormatter::paginated($data, $pagination);
    }

    /**
     * Check Nik.
     *
     * prodi.
     */

    public function checkNik(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'nik' => 'required',

        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => "Validasi Input",
                'errors' =>  $validator->errors()->all()
            ], 422);
        }
        $nik = request('nik');
        $biodata = DB::table('m_biodata')->where('nik', $nik)->first();
        if($biodata) {
            return ResponseFormatter::success($biodata,'NIK sudah terdaftar', 200);
        }else{
            return ResponseFormatter::error('NIK belum terdaftar', 200,false);
        }

    }

    /**
     * Formulir Tambah.
     *
     * prodi.
     */
    public function StoreTrxFormulir(Request $request)
    {

        $validator = Validator::make($request->all(), [
            'nama'     => 'required|string|max:255',
            'nik'      => 'required|string',
            'wa'       => 'required|string|max:15',
            'setup_pmb_id' => 'required|exists:m_setup_formulir_pmb,id',
            'sumber_informasi_id' => 'required|exists:m_setup_pmb_sumber_informasi,id',
            'email'    => 'required|email:rfc,dns',
            'password' => 'required|confirmed',
        ]);

        if (env('APP_DEBUG') === false) {

            $response = Http::asForm()->post(config('services.recaptcha.url'), [
                'secret'   => config('services.recaptcha.secret_key'),
                'response' => $request->token,
            ]);
            $json = $response->json();
            if (empty($json['success']) || !isset($json['score'])) {
                  return ResponseFormatter::error('Token Captcha Coba lagi', 400);;
            }
        }

        if ($validator->fails()) {
            return response()->json($validator->errors(), 400);
        }


        $nomor_aplikan = ResponseFormatter::noUrutAPL('pmb_formulir', 'APL', 'noaplikan');
//        $nomor_transaksi = ResponseFormatter::generateKodeTransaksi('trx_transaksi', 'code');

//        $tanggal_lahir = Carbon::parse($request->tanggal_lahir)->toDateString();
        $biodataData = [
            'nik' => $request->nik,
            'nama' => $request->nama,
            'email' => $request->email,
            'whatsapp' => $request->wa,
//            'tanggal_lahir' => $tanggal_lahir,
//            'tempat_lahir' => $request->tempat_lahir,
//            'prodi_id' => $request->negara_id,
//            'kampus_id' => $request->kampus_id,
//            'sumber_informasi_id' => $request->sumber_informasi_id,
//            'jenis_kelamin' => $request->jenis_kelamin,
            'created_at' => now(),
            'updated_at' => now(),
        ];
        DB::beginTransaction();
        try {
            $setup_pmb_formulir = DB::table('m_setup_formulir_pmb')->where('id', $request->setup_pmb_id)->first();
            // Insert ke m_biodata
            $bidata = Biodata::where('nik', $request->nik)->first();
            if($bidata){
               $pmb =  FormulirPmb::where('biodata_id', $bidata->id)
                    ->where('setup_pmb_formulir_id', $request->setup_pmb_id)
                    ->first();
                if($pmb){
                    return response()->json([
                        'status' => 'error',
                        'message' => 'NIK sudah terdaftar di jalur ini',
                    ], 400);
                }
                $biodata_id = $bidata->id;
            }else {
                $biodata_id = DB::table('m_biodata')->insertGetId($biodataData);
            }
            // Insert ke pmb_formulir
            $formulirData = [
                'noaplikan' => $nomor_aplikan,
                'nama' => $request->nama,
//                'nik' => $request->nik,
                'nopmb' => '',
                'setup_pmb_formulir_id' => $request->setup_pmb_id,

//                'jenis_sekolah_id' => $request->jenis_sekolah_id,
//                'jenis_pendaftar_id' => $request->status_awal_id,
//                'sumber_biaya_studi_id' => $request->sumber_biaya_studi_id,
//                'jenis_pembiayaan_id' => $request->jenis_pembiayaan_id,
//                'pendidikan_terakhir_id' => $request->pendidikan_terakhir_id,
//                'sekolah_id' => $request->sekolah_id,
//                'jurusan_sekolah_id' => $request->jurusan_sekolah_id,
//                'nisn' => $request->nisn,
//                'tahun_lulus' => $request->tahun_lulus,
//                'alamat_sekolah' => $request->alamat_sekolah,
                'sumber_informasi_id' => $request->sumber_informasi_id,
                'kampus_id' => $request->kampus_id,
                'prodi_id' => $request->prodi_id,
                'program_id' => $setup_pmb_formulir->program_id,
                'kelompok_id' => $request->kelompok_id,
                'biodata_id' => $biodata_id,
                'created_at' => now(),
                'updated_at' => now(),
            ];
            $formulir_id = DB::table('pmb_formulir')->insertGetId($formulirData);

            $user = User::create([
                'username' => $nomor_aplikan,
                'name' => $request->nama,
                'email' => $request->email,
                'password' => bcrypt($request->password),
                'status' => 1,
            ]);
            $userID = encode($user->id);
            $url = "https://pmb-x-laravel.vercel.app/verifikasi-email/{$userID}";

//            Mail::to($user->email)->send(new VerifikasiEmail($user, $url));
            dispatch(new VerifikasiEmailJob($user, $url));
            // Assign role to user
            $role = Role::where('name', 'CALON MAHASISWA')->first();
            if (! $role) {
                // Jika role tidak ada, buat role baru
                $role = Role::create(['name' => 'CALON MAHASISWA']);
            }
            // Assign role to user
            $user->assignRole('CALON MAHASISWA');

            $data = DB::table('pmb_formulir')->where('pmb_formulir.id', $formulir_id)
                ->join('m_biodata', 'pmb_formulir.biodata_id', '=', 'm_biodata.id')
                ->select('pmb_formulir.*')
                ->first();

            DB::commit();
            PaymentGatewayController::store($formulir_id);

        } catch (\Exception $e) {
            DB::rollBack();

            return response()->json([
                'status' => 'error',
                'message' => 'Gagal membuat transaksi PMB: '.$e->getMessage() . " Line ". $e->getLine(),
            ], 500);
        }

        return response()->json([
            'status' => 'success',
            'message' => 'created',
            'data' => $data,

        ], 201);
    }
}
