<?php

namespace App\Http\Controllers\Mahasiswa;

use Illuminate\Support\Str;
use App\Http\Controllers\Controller;
use App\Models\MasterData\Mahasiswa\Mahasiswa;
use App\Models\MasterData\Rekening;
use App\Models\Trx\BipotMahasiswa;
use App\Models\Trx\Khs;
use App\Models\Trx\Pembayaran;
use App\Models\Trx\PembayaranDetail;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Auth;

class PembayaranOnlineController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        new Middleware('permission:mahasiswa.pembayaran_online.index', only: ['index', 'buatTagihan']);
        new Middleware(('permission:mahasiswa.pembayaran_online.update'), only: ['update']);
    }
    public function index(Request $request)
    {
        $user = Auth::user();
        $mahasiswa = Mahasiswa::where('user_id', $user->id)->first();
        $roles = $user->role_name === 'MAHASISWA' ? $mahasiswa->id : $request->mahasiswa_id;

        $trxBipotMahasiswa = BipotMahasiswa::with('bipot')->where(['mahasiswa_id' => $roles])
            ->get();
        $tahun_id = Khs::with('tahunAkademik')->where('mahasiswa_id', $roles)->get();


        $summary = BipotMahasiswa::where(['mahasiswa_id' => $roles, 'tahun_id' => $request->tahun_id])
            ->selectRaw('SUM(jumlah * nominal) AS total_biaya, SUM(bayar) AS total_bayar')
            ->first();

        $pembayaran = Pembayaran::with('rekening', 'detailPembayaran')->where(['mahasiswa_id' => $roles, 'tahun_id' => $request->tahun_id])->get();
        $pembayaranDetail = PembayaranDetail::with('bipot_mahasiswa', 'pembayaran')->whereRelation('pembayaran', 'mahasiswa_id', $roles)
            ->whereRelation('pembayaran', 'tahun_id', $request->tahun_id)
            ->get();


        $rekening = Rekening::where('status', 'Aktif')->get();


        return inertia('mahasiswa/pembayaran-online/index', [
            'trx_bipot_mahasiswa' => $trxBipotMahasiswa,
            'tahun_id' => $tahun_id,
            'pembayaran' => $pembayaran,
            'summary' => $summary,
            'rekening' => $rekening,
            'pembayaran_detail' => $pembayaranDetail,
            'user' => $user,
            'mahasiswa' => $mahasiswa
        ]);
    }

    public function buatTagihan(Request $request, $id)
    {
        $trxBipotMahasiswa = BipotMahasiswa::with('bipot')->where('mahasiswa_id', $request->mahasiswa_id)
            ->get();

        return inertia('mahasiswa/pembayaran-online/bipot/buat-tagihan/index', [
            'id' => $id,
            'trx_bipot_mahasiswa' => $trxBipotMahasiswa
        ]);
    }

    public function update(Request $request, $id)
    {
        $data = $request->validate([
            'jumlah' => 'required|numeric',
            'tanggal' => 'required|date',
        ]);

        Pembayaran::findOrFail($id)->update($data);

        return back()->with('success', 'Pembayaran berhasil diupdate');
    }

    public function uploadBuktiPembayaran(Request $request)
    {
        $data = $request->validate([
            'mahasiswa_id' => 'required|integer',
            'tahun_id' => 'required|integer',
            'rekening_id' => 'required|integer',
            'bukti_setor' => 'required|string',
            'tanggal' => 'required|date',
            'metode_id' => 'required|string',
            'nominal' => 'required|numeric',
            'catatan' => 'nullable|string',
            'pemilik_rekening' => 'required|string',
            'dibayar' => 'required|numeric',
            'file' => 'required|file|mimes:jpg,jpeg,png,pdf|max:2048',
        ]);

        if ($request->hasFile('file')) {
            $file = $request->file('file');
            $filename = time() . '_' . $file->getClientOriginalName();
            $path = $file->storeAs('pembayaran/file', $filename, 'public');
            $data['file'] = $path;
        }

        $mahasiswa = Mahasiswa::findOrFail($data['mahasiswa_id']);

        Pembayaran::create([
            'no_trx' => 'TRX-' . time() . '-' . Str::upper(Str::random(6)),
            // 'formulir_pmb_id' => $data['metode_id'],
            'kampus_id' => $mahasiswa->kampus_id,
            'tahun_id' => $data['tahun_id'],
            'rekening_id' => $data['rekening_id'],
            'mahasiswa_id' => $data['mahasiswa_id'],
            'pmb_id' => $mahasiswa->pmb_id,
            'file' => $data['file'],
            'tanggal' => $data['tanggal'],
            'jumlah' => $data['dibayar'],
            'status' => 1,
            'keterangan' => $data['catatan'],
            'print' => 0,
            'created_by' => Auth::id(),
            'metode_pembayaran' => $data['metode_id'],
        ]);

        return back()->with('success', 'Bukti pembayaran berhasil diupload');
    }
}
