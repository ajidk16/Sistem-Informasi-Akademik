<?php

namespace App\Http\Controllers\MasterData;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\ProdiRequest;
use App\Models\MasterData\Fakultas;
use App\Models\MasterData\Prodi;
use App\Models\MasterData\Referensi\Jenjang;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class ProdiController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.prodi.create', only: ['create', 'store']),
            new Middleware('permission:master-data.prodi.update', only: ['edit', 'update']),
        ];
    }

    public function create()
    {

        $allFakultas = Fakultas::active()->get();
        $jenjangs = Jenjang::active()->get();
        $prodi = Prodi::active()->get();

        return inertia('master-data/prodi/create', [
            'allFakultas' => $allFakultas,
            'jenjangs' => $jenjangs,
            'prodi' => $prodi,
        ]);
    }

    public function store(ProdiRequest $request)
    {
        $pindah_prodi = isset($request->dapat_pindah_ke_prodi) ? implode('.', $request->dapat_pindah_ke_prodi) : null;

        Prodi::create([
            'kode_prodi' => $request->kode_prodi,
            'nama_prodi' => $request->nama_prodi,
            'fakultas_id' => $request->fakultas_id,
            'nama_inggris' => $request->nama_inggris,
            'jenjang' => $request->jenjang,
            'gelar' => $request->gelar,
            'format_nim' => $request->format_nim,
            'format_ijazah' => $request->format_ijazah,
            'file_ijazah' => $request->file_ijazah,
            'format_sk' => $request->format_sk,
            'format_no_surat_jurusan' => $request->format_no_surat_jurusan,
            'gunakan_nim_sementara' => $request->gunakan_nim_sementara ?? false,
            'dapat_pindah_ke_prodi' => $pindah_prodi,
            'nama_sesi' => $request->nama_sesi ?? 'Semester',
            'cek_prasyarat' => $request->cek_prasyarat ?? false,
            'total_sks_lulus' => $request->total_sks_lulus ?? 0,
            'default_sks' => $request->default_sks ?? 0,
            'default_jumlah_kehadiran' => $request->default_jumlah_kehadiran ?? 16,
            'kode_prodi_dikti' => $request->kode_prodi_dikti,
            'pajak_honor_dosen' => $request->pajak_honor_dosen ?? 10,
            'tidak_aktif' => $request->tidak_aktif ?? false,
            'nama_pejabat' => $request->nama_pejabat,
            'nama_jabatan' => $request->nama_jabatan,
            'normal_studi' => $request->normal_studi ?? 0,
            'batas_studi' => $request->batas_studi ?? 0,
            'jml_sesi_tahun' => $request->jml_sesi_tahun ?? 0,
            'no_sk_dikti' => $request->no_sk_dikti,
            'tanggal_sk_dikti' => $request->tanggal_sk_dikti,
            'no_sk_ban' => $request->no_sk_ban,
            'tanggal_sk_ban' => $request->tanggal_sk_ban,
            'akreditasi' => $request->akreditasi,
            'status' => $request->status ?? 'aktif',
            'created_by' => auth()->id(),
        ]);

        return redirect()->route('master-data.fakultas.index')
            ->with('success', 'Program studi berhasil ditambahkan!');
    }

    public function show(Prodi $prodi)
    {
        $prodi->load('fakultas');

        return inertia('master-data/prodi/show', [
            'prodi' => $prodi,
        ]);
    }

    public function edit(Prodi $prodi)
    {
        $prodi->load('fakultas');
        $allFakultas = Fakultas::active()->get();
        $jenjangs = Jenjang::active()->get();
        $prodis = Prodi::active()->whereNot('id', $prodi->id)->get();

        return inertia('master-data/prodi/edit', [
            'prodi' => $prodi,
            'prodis' => $prodis,
            'allFakultas' => $allFakultas,
            'jenjangs' => $jenjangs,
        ]);
    }

    public function update(ProdiRequest $request, Prodi $prodi)
    {
        $pindah_prodi = isset($request->dapat_pindah_ke_prodi) ? implode('.', $request->dapat_pindah_ke_prodi) : null;
        $prodi->update([
            'kode_prodi' => $request->kode_prodi,
            'nama_prodi' => $request->nama_prodi,
            'fakultas_id' => $request->fakultas_id,
            'nama_inggris' => $request->nama_inggris,
            'jenjang' => $request->jenjang,
            'gelar' => $request->gelar,
            'format_nim' => $request->format_nim,
            'format_ijazah' => $request->format_ijazah,
            'file_ijazah' => $request->file_ijazah,
            'format_sk' => $request->format_sk,
            'format_no_surat_jurusan' => $request->format_no_surat_jurusan,
            'gunakan_nim_sementara' => $request->gunakan_nim_sementara ?? false,
            'dapat_pindah_ke_prodi' => $pindah_prodi,
            'nama_sesi' => $request->nama_sesi ?? 'Semester',
            'cek_prasyarat' => $request->cek_prasyarat ?? false,
            'total_sks_lulus' => $request->total_sks_lulus ?? 0,
            'default_sks' => $request->default_sks ?? 0,
            'default_jumlah_kehadiran' => $request->default_jumlah_kehadiran ?? 16,
            'kode_prodi_dikti' => $request->kode_prodi_dikti,
            'pajak_honor_dosen' => $request->pajak_honor_dosen ?? 10,
            'tidak_aktif' => $request->tidak_aktif ?? false,
            'nama_pejabat' => $request->nama_pejabat,
            'nama_jabatan' => $request->nama_jabatan,
            'normal_studi' => $request->normal_studi ?? 0,
            'batas_studi' => $request->batas_studi ?? 0,
            'jml_sesi_tahun' => $request->jml_sesi_tahun ?? 0,
            'no_sk_dikti' => $request->no_sk_dikti,
            'tanggal_sk_dikti' => $request->tanggal_sk_dikti,
            'no_sk_ban' => $request->no_sk_ban,
            'tanggal_sk_ban' => $request->tanggal_sk_ban,
            'akreditasi' => $request->akreditasi,
            'status' => $request->status ?? 'aktif',
            'updated_by' => auth()->id(),
        ]);

        return to_route('master-data.fakultas.index');
    }

    public function destroy(Prodi $prodi)
    {
        $prodi->delete();

        return back();
    }

    public function filter(Request $request)
    {
        return Prodi::where('fakultas_id', $request->fakultas_id)->get();
    }
}
