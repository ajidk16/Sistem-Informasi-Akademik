<?php

namespace App\Http\Controllers\Bauk;

use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use App\Http\Controllers\Controller;
use App\Http\Requests\Trx\BipotMahasiswaRequest;
use App\Models\MasterData\Biaya\BiayaPotonganMahasiswaDetail;
use App\Models\MasterData\Mahasiswa\Mahasiswa;
use App\Models\MasterData\Rekening;
use App\Models\Trx\BipotMahasiswa;
use App\Models\Trx\Pembayaran;
use App\Models\Trx\PembayaranDetail;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class HerRegPembayaranController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:bauk.her-reg-pembayaran.index', only: ['index']),
            new Middleware('permission:bauk.her-reg-pembayaran.create', only: ['store']),
            new Middleware('permission:bauk.her-reg-pembayaran.update', only: ['update']),
        ];
    }

    public function index(Request $request)
    {
        $trxBipotMahasiswa = BipotMahasiswa::with('bipot')->where('mahasiswa_id', $request->mahasiswa_id)
            ->orderBy('created_at', 'desc')
            ->get();
        $mahasiswa = Mahasiswa::with('biodata', 'program', 'prodi', 'status_awal', 'tahun_akademik')->where('id', $request->mahasiswa_id)->first();
        $bipotDetail = BiayaPotonganMahasiswaDetail::with('bipot')->whereRelation('bipot_mahasiswa', 'kode_tahun', $request->tahun_id)->get();
        $pembayaran = Pembayaran::with('detailPembayaran.bipot_mahasiswa')->get();


        return inertia('bauk/her-reg-pembayaran/index', [
            'tahun_id' => getTahunAkademik(),
            'trx_bipot_mahasiswa' => $trxBipotMahasiswa,
            'mahasiswa' => $mahasiswa,
            'bipot_detail' => $bipotDetail,
            'pembayaran' => $pembayaran,
        ]);
    }

    public function store(BipotMahasiswaRequest $request, BipotMahasiswa $bipotMahasiswa)
    {
        $data = $request->validated();
        $bipotMahasiswaDetail = BiayaPotonganMahasiswaDetail::find($data['bipot_detail_id']);
        $data['bipot_id'] = $bipotMahasiswaDetail->m_biaya_potongan_id;

        $data['urut'] = 0;
        $data['trx_kode'] = 'TRX-' . uniqid();


        $bipotMahasiswa->create($data);

        return back();
    }

    public function update(BipotMahasiswaRequest $request, $id)
    {
        $data = $request->validated();

        $bipotMahasiswaDetail = BiayaPotonganMahasiswaDetail::find($data['bipot_detail_id']);
        $data['bipot_id'] = $bipotMahasiswaDetail->m_biaya_potongan_id;

        $data['urut'] = 0;

        $bipotMahasiswa = BipotMahasiswa::find($id);

        $bipotMahasiswa->update($data);

        return back();
    }

    public function tambahPembayaran(Request $request)
    {
        $trxBipotMahasiswa = BipotMahasiswa::with('bipot')->where('mahasiswa_id', $request->mahasiswa_id)
            ->orderBy('created_at', 'desc')
            ->get();
        $mahasiswa = Mahasiswa::with('biodata', 'program', 'prodi', 'status_awal', 'tahun_akademik')->where('id', $request->mahasiswa_id)->first();
        $bipotDetail = BiayaPotonganMahasiswaDetail::with('bipot')->whereRelation('bipot_mahasiswa', 'kode_tahun', $request->tahun_id)->get();
        $rekening = Rekening::where('status', 'Aktif')->get();

        return inertia('bauk/her-reg-pembayaran/tambah-pembayaran', [
            'mahasiswa' => $mahasiswa,
            'bipot_detail' => $bipotDetail,
            'trx_bipot_mahasiswa' => $trxBipotMahasiswa,
            'rekening' => $rekening,
        ]);
    }

    public function updatePembayaran(Request $request)
    {
        $validated = $request->validate([
            'filter' => 'required|array',
            'data' => 'required|json',
        ]);

        $pembayaranData = json_decode($validated['data'], true);
        $filter = $validated['filter'];

        if (empty($pembayaranData)) {
            return back()->with('error', 'Tidak ada data pembayaran untuk diproses.');
        }

        try {
            DB::transaction(function () use ($pembayaranData, $filter) {
                foreach ($pembayaranData as $item) {
                    if (!isset($item['dibayar']) || (float)$item['dibayar'] <= 0) {
                        continue;
                    }

                    $bipotMahasiswa = BipotMahasiswa::find($item['id']);
                    if (!$bipotMahasiswa) {
                        continue;
                    }

                    $bipotMahasiswa->increment('bayar', (float)$item['dibayar']);

                    $pembayaran = Pembayaran::create([
                        'no_trx' => 'TRX-' . time() . '-' . Str::upper(Str::random(6)),
                        'kampus_id' => $item['kampus_id'],
                        'tahun_id' => $item['tahun_id'],
                        'pmb_id' => $item['pmb_id'],
                        'formulir_pmb_id' => $item['pmb_id'],
                        'rekening_id' => $filter['rekening'],
                        'mahasiswa_id' => $item['mahasiswa_id'],
                        'tanggal' => $filter['tanggal'],
                        'jumlah' => (float)$item['dibayar'],
                        'metode_pembayaran' => $filter['metode'],
                        'status' => 2,
                        'keterangan' => $filter['keterangan'] ?? null,
                        'print' => 1,
                        'created_by' => Auth::id(),
                        'updated_by' => Auth::id(),
                    ]);

                    PembayaranDetail::create([
                        'trx_pembayaran_id' => $pembayaran->id,
                        'bipot_mahasiswa_id' => $item['id'],
                        'bipot_id' => $item['bipot_id'],
                        'jumlah' => (float)$item['dibayar'],
                        'catatan' => $filter['keterangan'] ?? null,
                        'status' => 2,
                        'created_by' => Auth::id(),
                        'updated_by' => Auth::id(),
                    ]);
                }
            });
        } catch (\Exception $e) {
            Log::error('Gagal memperbarui pembayaran: ' . $e->getMessage(), [
                'trace' => $e->getTraceAsString(),
                'request' => $request->all()
            ]);

            return back()->with('error', 'Terjadi kesalahan saat menyimpan data pembayaran. Silakan coba lagi.');
        }

        return back()->with('success', 'Semua data pembayaran telah berhasil disimpan.');
    }
}
