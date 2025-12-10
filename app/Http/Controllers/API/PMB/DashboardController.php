<?php

namespace App\Http\Controllers\API\PMB;

use App\Helpers\ResponseFormatter;
use App\Http\Controllers\Controller;
use App\Jobs\Authentication\VerifikasiEmailJob;
use App\Models\MasterData\Mahasiswa\Biodata;
use App\Models\MasterData\Mahasiswa\BiodataAsalPT;
use App\Models\MasterData\Mahasiswa\BiodataMenetap;
use App\Models\MasterData\Mahasiswa\BiodataOrangTua;
use App\Models\MasterData\Mahasiswa\BiodataPekerjaan;
use App\Models\MasterData\Mahasiswa\BiodataPendukung;
use App\Models\MasterData\Mahasiswa\BiodataSekolah;
use App\Models\Pmb\FormulirPmb;
use App\Models\User;
use Carbon\Carbon;
use Dedoc\Scramble\Attributes\Group;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
#[Group('Dashboard Biodata')]

class DashboardController extends Controller
{
    /**
     * user.
     *
     */
    public function  user()
    {
        $user = auth()->user();
        $data = DB::table('pmb_formulir')
            ->where('noaplikan', $user->username)
            ->leftJoin('m_setup_formulir_pmb', 'pmb_formulir.setup_pmb_formulir_id', '=', 'm_setup_formulir_pmb.id')
            ->leftJoin('trx_pembayaran', 'pmb_formulir.id', '=', 'trx_pembayaran.pmb_id')
            ->leftJoin('users', 'pmb_formulir.noaplikan', '=', 'users.username')
            ->select('pmb_formulir.*', 'm_setup_formulir_pmb.nama as nama_formulir', 'trx_pembayaran.no_trx as no_invoice', 'trx_pembayaran.status as status_pembayaran','trx_pembayaran.snap_token','users.email_verified_at')
            ->first();
        return ResponseFormatter::success($data, 'PMB User retrieved successfully');

    }
    /**
     * Pendaftar.
     *
     */
    public function getPendaftar(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'noaplikan' => 'required',

        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => "Validasi Input",
                'errors' =>  $validator->errors()->all()
            ], 422);
        }
        $data = FormulirPmb::query()
            ->with([
                'status_awal',
                'jenisPembiayaan',
                'sumberInformasi',
                'sumberBiayaStudi',
                'pendidikanTerakhir',
                'jalurMasuk',
            ])
            ->where('noaplikan', $request->noaplikan)
            ->select('noaplikan','nopmb','jenis_pendaftar_id','jenis_pembiayaan_id','jalur_masuk_id', 'sumber_biaya_studi_id', 'kelompok_id', 'kampus_id','pendidikan_terakhir_id','biodata_id')
            ->first();
        if (! $data) {
            return ResponseFormatter::error('Pendaftar PMB tidak ditemukan', 404);
        }

        return ResponseFormatter::success($data, 'PMB Pendaftar retrieved successfully');

    }
    /**
     * Pendaftar Store.
     *
     */
    public function storePendaftar(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'noaplikan' => 'required',
            'jenis_pendaftar_id' => 'required',
            'sumber_biaya_studi_id' => 'required',
            'pendidikan_terakhir_id' => 'required',
            'jalur_masuk_id' => 'required',
            'jenis_pembiayaan_id' => 'required',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => "Validasi Input",
                'errors' =>  $validator->errors()->all()
            ], 422);
        }
        $data = FormulirPmb::where( 'noaplikan', $request->noaplikan)->update([
            'jenis_pendaftar_id' => $request->jenis_pendaftar_id,
            'sumber_biaya_studi_id' => $request->sumber_biaya_studi_id,
            'pendidikan_terakhir_id' => $request->pendidikan_terakhir_id,
            'jalur_masuk_id' => $request->jalur_masuk_id,
            'jenis_pembiayaan_id' => $request->jenis_pembiayaan_id,
        ]);

        return ResponseFormatter::success($data, 'retrieved successfully');

    }

    /**
     * Peminatan Prodi.
     *
     * Jenjang.
     */
    public function getPeminatanProdi(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'noaplikan' => 'required',

        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => "Validasi Input",
                'errors' =>  $validator->errors()->all()
            ], 422);
        }
        $data = FormulirPmb::query()
            ->with([
                'kelompok',
                'program',
                'prodi',
                'kampus',
            ])
            ->where('noaplikan', $request->noaplikan)
            ->select('noaplikan', 'prodi_id', 'kelompok_id', 'kampus_id')
            ->first();
        if (! $data) {
            return ResponseFormatter::error('Peminatan PMB tidak ditemukan', 404);
        }

        return ResponseFormatter::success($data, 'PMB Peminatan retrieved successfully');

    }

    /**
     * Peminatan Prodi Store.
     *
     * Jenjang.
     */
    public function storePeminatanProdi(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'noaplikan' => 'required',
            'program_id' => 'required',
            'prodi_id' => 'required',
            'kelompok_id' => 'required',
            'kampus_id' => 'required',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => "Validasi Input",
                'errors' =>  $validator->errors()->all()
            ], 422);
        }
        $data = FormulirPmb::updateOrCreate([
            'noaplikan'=> $request->noaplikan
        ],[
            'program_id' => $request->program_id,
            'prodi_id' => $request->prodi_id,
            'kelompok_id' => $request->kelompok_id,
            'kampus_id' => $request->kampus_id,
        ]);


        return ResponseFormatter::success($data, 'retrieved successfully');

    }
    /**
     * Verifikasi Email.
     *
     * Jenjang.
     */
    public function  verifikasiEmail($id)
    {
        $id = decode($id);
        $user = User::find($id);
        if (!$user) {
            return ResponseFormatter::error('User not found', 404);

        }
        $user->email_verified_at = Carbon::now();
        $user->save();
        return ResponseFormatter::success($user, 'Email verified successfully');
    }
    /**
     * Kirimi Verifikasi Email Ulang.
     *
     * Jenjang.
     */
    public function sendVerifikasiEmail($id)
    {

        $user = User::find($id);
        if (!$user) {
            return ResponseFormatter::error('User not found', 404);

        }
        if ($user->email_verified_at) {
            return ResponseFormatter::error('Email already verified', 400);
        }
        $userID = encode($user->id);
        $url = "http://127.0.0.1:3000/verifikasi-email/{$userID}";
        dispatch(new VerifikasiEmailJob($user, $url));

        return ResponseFormatter::success($user, 'Verification email sent successfully');
    }

    /**
     * Data Pendidikan.
     *
     * Jenjang.
     */
    public function getPendidikan(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'biodata_id' => 'required',

        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => "Validasi Input",
                'errors' =>  $validator->errors()->all()
            ], 422);
        }
        $data = BiodataSekolah::query()
            ->with([
                'sekolah',
                'jurusan_sekolah',
            ])
            ->where('biodata_id', $request->biodata_id)
            ->select('biodata_id', 'sekolah_id', 'jurusan_sekolah_id', 'alamat_sekolah', 'tahun_lulus', 'nisn','no_ijazah','nilai_un','nilai_rapor')
            ->first();
        if (! $data) {
            return ResponseFormatter::error('Sekolah  tidak ditemukan', 200);
        }

        return ResponseFormatter::success($data, 'Sekolah retrieved successfully');

    }
    /**
     * Data Pendidikan Store.
     *
     * Jenjang.
     */
    public function storePendidikan(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'biodata_id' => 'required',
            'sekolah_id' => 'required',
            'jurusan_sekolah_id' => 'required',
            'alamat_sekolah' => 'required',
            'tahun_lulus' => 'required',
            'nisn' => 'required',
            'no_ijazah' => 'required',
            'nilai_un' => 'required',
            'nilai_rapor' => 'required',

        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => "Validasi Input",
                'errors' =>  $validator->errors()->all()
            ], 422);
        }
        $data = BiodataSekolah::updateOrCreate([
            'biodata_id'=> $request->biodata_id
        ],[
            'sekolah_id' => $request->sekolah_id,
            'jurusan_sekolah_id' => $request->jurusan_sekolah_id,
            'alamat_sekolah' => $request->alamat_sekolah,
            'tahun_lulus' => $request->tahun_lulus,
            'nisn' => $request->nisn,
            'no_ijazah' => $request->no_ijazah,
            'nilai_un' => $request->nilai_un,
            'nilai_rapor' => $request->nilai_rapor,
        ]);

        return ResponseFormatter::success($data, 'Sekolah retrieved successfully');

    }

    /**
     * Asal Perguruan Tinggi.
     *
     * Jenjang.
     */
    public function getAsalPT(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'biodata_id' => 'required',

        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => "Validasi Input",
                'errors' =>  $validator->errors()->all()
            ], 422);
        }
        $data = BiodataAsalPT::query()

            ->where('biodata_id', $request->biodata_id)
            ->select('biodata_id', 'asal_pt_id', 'prodi_id', 'no_sk_pindahan', 'tahun_lulus', 'tanggal_sk_pindahan','ipk','jumlah_transfer_sks')
            ->first();
        if (! $data) {
            return ResponseFormatter::error('asal perguruan tinggi  tidak ditemukan', 404);
        }

        return ResponseFormatter::success($data, 'Asal Perguruan Tinggi retrieved successfully');

    }
    /**
     * Asal Perguruan Tinggi Store.
     *
     * Jenjang.
     */
    public function storeAsalPT(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'biodata_id' => 'required',
            'asal_pt_id' => 'required',
            'prodi_id' => 'required',
            'no_sk_pindahan' => 'required',
            'tahun_lulus' => 'required',
            'tanggal_sk_pindahan' => 'required',
            'ipk' => 'required',
            'jumlah_transfer_sks' => 'required',

        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => "Validasi Input",
                'errors' =>  $validator->errors()->all()
            ], 422);
        }
        $data = BiodataAsalPT::updateOrCreate([
                'biodata_id'=> $request->biodata_id
            ],[
                'asal_pt_id' => $request->asal_pt_id,
                'prodi_id' => $request->prodi_id,
                'no_sk_pindahan' => $request->no_sk_pindahan,
                'tahun_lulus' => $request->tahun_lulus,
                'tanggal_sk_pindahan' => $request->tanggal_sk_pindahan,
                'ipk' => $request->ipk,
                'jumlah_transfer_sks' => $request->jumlah_transfer_sks,
            ]);


        return ResponseFormatter::success($data, 'Asal Perguruan Tinggi retrieved successfully');

    }

    /**
     * Data Kependudukan.
     *
     * Jenjang.
     */

    public function getBiodata(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'biodata_id' => 'required',

        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => "Validasi Input",
                'errors' =>  $validator->errors()->all()
            ], 422);
        }
        $data = Biodata::query()

            ->where('id', $request->biodata_id)
            ->first();
        if (! $data) {
            return ResponseFormatter::error('Biodata tidak ditemukan', 404);
        }

        return ResponseFormatter::success($data, 'Biodata retrieved successfully');

    }
    /**
     * Data Kependudukan Store.
     *
     * Jenjang.
     */

    public function storeBiodata(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'biodata_id' => 'required',
            'nokk'      => 'required',
            'nik'       => 'required',
            'nama'      => 'required',
            'email'     => 'required|email',
            'whatsapp'  => 'required',
            'tanggal_lahir' => 'required|date',
            'agama_id'  => 'required',
            'jenis_kelamin' => 'required',
            'berat_badan'   => 'required',
            'gol_darah'     => 'required',
            'ukuran_baju'   => 'required',
            'tinggi_badan'  => 'required',
            'status_sipil'  => 'required',
            'tempat_lahir'  => 'required',
            'negara_id'     => 'required',
            'alamat'        => 'required',
            'suku'          => 'required',
            'rw'            => 'required',
            'rt'            => 'required',
            'dusun'         => 'required',
            'kelurahan'     => 'required',
            'kode_pos'      => 'required',
            'kecamatan'     => 'required',
            'kode_wilayah'  => 'required',
            'kota'          => 'required',
            'provinsi'      => 'required',
            'ukuran_almamater' => 'required',

        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => "Validasi Input",
                'errors' =>  $validator->errors()->all()
            ], 422);
        }
        $data = Biodata::findOrFail($request->biodata_id);

        $data->update([
            'nokk'      => $request->nokk,
            'nik'       => $request->nik,
            'nama'      => $request->nama,
            'email'     => $request->email,
            'whatsapp'  => $request->whatsapp,
            'tanggal_lahir' => $request->tanggal_lahir,
            'agama_id'      => $request->agama_id,
            'jenis_kelamin' => $request->jenis_kelamin,
            'berat_badan'   => $request->berat_badan,
            'gol_darah'     => $request->gol_darah,
            'ukuran_baju'   => $request->ukuran_baju,
            'tinggi_badan'  => $request->tinggi_badan,
            'status_sipil'  => $request->status_sipil,
            'tempat_lahir'  => $request->tempat_lahir,
            'negara_id'     => $request->negara_id,
            'alamat'        => $request->alamat,
            'suku'          => $request->suku,
            'rw'            => $request->rw,
            'rt'            => $request->rt,
            'dusun'         => $request->dusun,
            'kelurahan'     => $request->kelurahan,
            'kode_pos'      => $request->kode_pos,
            'kecamatan'     => $request->kecamatan,
            'kode_wilayah'  => $request->kode_wilayah,
            'kota'          => $request->kota,
            'provinsi'      => $request->provinsi,
            'ukuran_almamater' => $request->ukuran_almamater
        ]);

        return ResponseFormatter::success($data, 'Biodata retrieved successfully');

    }
    /**
     * Data Menetap.
     *
     * Jenjang.
     */

    public function getMenetap(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'biodata_id' => 'required',

        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => "Validasi Input",
                'errors' =>  $validator->errors()->all()
            ], 422);
        }
        $data = BiodataMenetap::query()

            ->where('biodata_id', $request->biodata_id)
            ->first();
        if (! $data) {
            return ResponseFormatter::error('Menetap tidak ditemukan', 404);
        }

        return ResponseFormatter::success($data, 'Menetap retrieved successfully');

    }
    /**
     * Data Menetap Store.
     *
     * Jenjang.
     */

    public function storeMenetap(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'biodata_id' => 'required',

        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => "Validasi Input",
                'errors' =>  $validator->errors()->all()
            ], 422);
        }
        $data = BiodataMenetap::updateOrCreate([
            'biodata_id'=> $request->biodata_id
        ],[
            'jenis_tempat_tinggal_id' => $request->jenis_tempat_tinggal_id,
            'alat_transportasi_id' => $request->alat_transportasi_id,
            'nomor_kendaraan' => $request->nomor_kendaraan,
            'jarak_dari_kampus' => $request->jarak_kampus,
            'alamat' => $request->alamat,
            'rt' => $request->rt,
            'rw' => $request->rw,
        ]);

        return ResponseFormatter::success($data, 'Menetap retrieved successfully');

    }
    /**
     * Data Lain.
     *
     * Jenjang.
     */

    public function getLain(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'biodata_id' => 'required',

        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => "Validasi Input",
                'errors' =>  $validator->errors()->all()
            ], 422);
        }
        $data = BiodataPendukung::query()

            ->where('biodata_id', $request->biodata_id)
            ->first();
        if (! $data) {
            return ResponseFormatter::error('Data Lain tidak ditemukan', 404);
        }

        return ResponseFormatter::success($data, 'Data Lain retrieved successfully');

    }
    /**
     * Data Lain Store.
     *
     * Jenjang.
     */

    public function storeLain(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'biodata_id' => 'required',
            'no_pokok_wajib_pajak' => 'nullable',
            'no_sim' => 'nullable',
            'no_kps' => 'nullable',
            'no_kip' => 'nullable',

        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => "Validasi Input",
                'errors' =>  $validator->errors()->all()
            ], 422);
        }
        $data = BiodataPendukung::updateOrCreate([
            'biodata_id'=> $request->biodata_id
        ],[
            'no_pokok_wajib_pajak' => $request->no_pokok_wajib_pajak,
            'no_sim' => $request->no_sim,
            'no_kps' => $request->no_kps,
            'no_kip' => $request->no_kip,
        ]);

        return ResponseFormatter::success($data, 'Data Lain retrieved successfully');

    }

    /**
     * Data Orang Tua.
     *
     * Jenjang.
     */

    public function getOrangTua(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'biodata_id' => 'required',

        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => "Validasi Input",
                'errors' =>  $validator->errors()->all()
            ], 422);
        }
        $data = BiodataOrangTua::query()

            ->where('biodata_id', $request->biodata_id)
            ->first();
        if (! $data) {
            return ResponseFormatter::error('Orang Tua tidak ditemukan', 404);
        }

        return ResponseFormatter::success($data, 'Orang Tua retrieved successfully');

    }
    /**
     * Data Orang Tua Store.
     *
     * Jenjang.
     */

    public function storeOrangTua(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'biodata_id' => 'required',
            'ayah_nama' => 'nullable',
            'ayah_nik' => 'nullable',
            'ayah_tanggal_lahir' => 'nullable|date',
            'ayah_agama_id' => 'nullable',
            'ayah_pendidikan_id' => 'nullable',
            'ayah_pekerjaan_id' => 'nullable',
            'ayah_penghasilan_id' => 'nullable',
            'ayah_status_hidup' => 'nullable',
            'ibu_nama' => 'nullable',
            'ibu_nik' => 'nullable',
            'ibu_tanggal_lahir' => 'nullable|date',
            'ibu_agama_id' => 'nullable',
            'ibu_status_hidup' => 'nullable',
            'ibu_pendidikan_id' => 'nullable',
            'ibu_pekerjaan_id' => 'nullable',
            'ibu_penghasilan_id' => 'nullable',
            'nomor_wa' => 'nullable',
            'telepon' => 'nullable',
            'email' => 'nullable|email',
            'alamat' => 'nullable',
            'rt' => 'nullable',
            'rw' => 'nullable',
            'kelurahan' => 'nullable',
            'kecamatan' => 'nullable',
            'kode_pos' => 'nullable',
            'kota' => 'nullable',
            'provinsi' => 'nullable',

        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => "Validasi Input",
                'errors' =>  $validator->errors()->all()
            ], 422);
        }
        $data = BiodataOrangTua::updateOrCreate([
            'biodata_id' => $request->biodata_id
        ],[
            'ayah_nama' => $request->ayah_nama,
            'ayah_nik' => $request->ayah_nik,
            'ayah_tanggal_lahir' => $request->ayah_tanggal_lahir,
            'ayah_agama_id' => $request->ayah_agama_id,
            'ayah_pendidikan_id' => $request->ayah_pendidikan_id,
            'ayah_pekerjaan_id' => $request->ayah_pekerjaan_id,
            'ayah_penghasilan_id' => $request->ayah_penghasilan_id,
            'ayah_status_hidup' => $request->ayah_status_hidup,
            'ibu_nama' => $request->ibu_nama,
            'ibu_nik' => $request->ibu_nik,
            'ibu_tanggal_lahir' => $request->ibu_tanggal_lahir,
            'ibu_agama_id' => $request->ibu_agama_id,
            'ibu_status_hidup' => $request->ibu_status_hidup,
            'ibu_pendidikan_id' => $request->ibu_pendidikan_id,
            'ibu_pekerjaan_id' => $request->ibu_pekerjaan_id,
            'ibu_penghasilan_id' => $request->ibu_penghasilan_id,
            'nomor_wa' => $request->nomor_wa,
            'telepon' => $request->telepon,
            'email' => $request->email,
            'alamat' => $request->alamat,
            'rt' => $request->rt,
            'rw' => $request->rw,
            'kelurahan' => $request->kelurahan,
            'kecamatan' => $request->kecamatan,
            'kode_pos' => $request->kode_pos,
            'kota' => $request->kota,
            'provinsi' => $request->provinsi,
        ]);


        return ResponseFormatter::success($data, 'Orang Tua retrieved successfully');

    }

    /**
     * Data Pekerjaan.
     *
     * Jenjang.
     */

    public function getPekerjaan(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'biodata_id' => 'required',

        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => "Validasi Input",
                'errors' =>  $validator->errors()->all()
            ], 422);
        }
        $data = BiodataPekerjaan::query()

            ->where('biodata_id', $request->biodata_id)
            ->first();
        if (! $data) {
            return ResponseFormatter::error('Pekerjaan tidak ditemukan', 404);
        }

        return ResponseFormatter::success($data, 'Pekerjaan retrieved successfully');

    }

    /**
     * Data Pekerjaan Store.
     *
     * Jenjang.
     */

    public function storePekerjaan(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'biodata_id' => 'required',
            'nama_perusahaan' => 'nullable',
            'jabatan' => 'nullable',
            'alamat_perusahaan' => 'nullable',
            'telepon_perusahaan' => 'nullable',

        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => "Validasi Input",
                'errors' =>  $validator->errors()->all()
            ], 422);
        }
        $data = BiodataPekerjaan::updateOrCreate([
            'biodata_id' => $request->biodata_id
        ],[
            'nama_perusahaan' => $request->nama_perusahaan,
            'jabatan' => $request->jabatan,
            'alamat_perusahaan' => $request->alamat_perusahaan,
            'telepon_perusahaan' => $request->telepon_perusahaan,

            ]);



        return ResponseFormatter::success($data, 'Pekerjaan retrieved successfully');

    }






    public function storeRiwayatPekerjaan(Request $request)
    {
        $userId = auth()->user()?->formulir_pmb_id;

        $validatedData = $request->validate([
            'nama' => 'required|string|max:255',
            'alamat' => 'required|string|max:255',
            'jabatan' => 'required',
            'deskripsi' => 'nullable',
            'tanggal_mulai' => 'nullable',
            'tahun_mulai' => 'nullable',
            'tanggal_selesai' => 'nullable',
            'tahun_selesai' => 'nullable',
            'atasan' => 'nullable',
            'kontak_referensi' => 'nullable',
        ]);
        $validatedData['formulir_pmb_id'] = $userId;

        $riwayat = DB::table('trx_formulir_pmb_biodata_riwayat_pekerjaan')->updateOrInsert([
            'formulir_pmb_id' => $userId,
        ],
            $validatedData
        );

        return ResponseFormatter::success($riwayat, 'Riwayat Pekerjaan created successfully');
    }

    public function storeBerkas(Request $request)
    {
        $userId = auth()->user()?->formulir_pmb_id;
        $prasyarat = DB::table('m_setup_pmb_prasyarat')->where('id', $request->prasyarat_id)->first();
        $biodata_berkas = DB::table('trx_formulir_pmb_biodata_berkas')->updateOrInsert([
            'formulir_pmb_id' => $userId,
            'setup_pmb_prasyarat_id' => $request->prasyarat_id,
        ], [
            'formulir_pmb_id' => $userId,
            'setup_pmb_prasyarat_id' => $request->prasyarat_id,
            'nama' => $prasyarat->nama,
            'path_file' => $request->path_file,
            'nama_file' => $request->nama_file,
        ]);

        return ResponseFormatter::success($biodata_berkas, 'Berkas  successfully');
    }

    public function storeBuktiPembayaran(Request $request)
    {
        $userId = auth()->user()?->formulir_pmb_id;
        $biodata_berkas = DB::table('trx_transaksi')->where([
            'id' => $request->id,
            'formulir_pmb_id' => $userId,
        ])->first();
        if ($biodata_berkas) {
            DB::table('trx_transaksi')->
            where([
                'id' => $request->id,
                'formulir_pmb_id' => $userId,
            ])->update([
                'foto_bukti_pembayaran' => $request->file_name,
            ]);

        } else {
            return ResponseFormatter::error('Bukti Pembayaran Not Found', 404);
        }

        return ResponseFormatter::success($biodata_berkas, 'Berkas  successfully');
    }

    public function getBerkas(Request $request)
    {
        $userId = auth()->user()?->formulir_pmb_id;
        $biodata_berkas = DB::table('trx_formulir_pmb_biodata_berkas')->where(
            'formulir_pmb_id', $userId,

        )->get();

        return ResponseFormatter::success($biodata_berkas, 'Berkas  successfully');
    }

    public function wawancara(Request $request)
    {
        $userId = auth()->user()?->formulir_pmb_id;
        $wawancara = DB::table('trx_pmb_wawancara')->where('formulir_pmb_id', $userId)->first();

        return ResponseFormatter::success($wawancara, 'Wawancara  successfully');
    }

    public function getPayment(Request $request)
    {
        $userId = auth()->user()?->username;
        $pmb_formulir = DB::table('pmb_formulir')
            ->where('noaplikan', $userId)
            ->first();

        $trx = DB::table('trx_transaksi')->where('formulir_pmb_id', $pmb_formulir->id)
            ->leftJoin('trx_transaksi_details', 'trx_transaksi.id', '=', 'trx_transaksi_details.transaksi_id')
            ->first();

        return ResponseFormatter::success($trx, 'Payment  successfully');
    }
}
