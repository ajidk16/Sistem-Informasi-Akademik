<?php

namespace App\Repositories\MasterData\Biaya;

use App\Models\MasterData\Biaya\BiayaPotonganMahasiswa;

class BiayaPotonganMahasiswaRepository
{
    public function index($currentPage, $perPage, $prodiId = null, $programId = null)
    {
        $query = BiayaPotonganMahasiswa::search()->select(
            'id',
            'kode_tahun',
            'kode_sk',
            'nama',
            'catatan',
            'default',
            'bipot',
            'batas_konfirmasi_bayar',
            'batas_bayar_uts',
            'batas_bayar_uts_nominal',
            'batas_bayar_uas',
            'batas_bayar_uas_nominal',
            'status',
            'prodi_id',
            'program_id'
        )
            ->where('prodi_id', $prodiId)
            ->where('program_id', $programId)
            ->with('prodi', 'program', 'tahun_akademik')

            ->latest();

        return $query->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();
    }

    public function store(array $data)
    {
        return BiayaPotonganMahasiswa::create($data);
    }

    public function update($data, $id)
    {
        $biayaPotonganMahasiswa = BiayaPotonganMahasiswa::findOrFail($id);
        $biayaPotonganMahasiswa->update($data);

        return $biayaPotonganMahasiswa;
    }

    public function destroy($id)
    {
        $biayaPotonganMahasiswa = BiayaPotonganMahasiswa::findOrFail($id);
        $biayaPotonganMahasiswa->delete();

        return $biayaPotonganMahasiswa;
    }

    public function show($id)
    {
        return BiayaPotonganMahasiswa::with(['prodi:id,nama_prodi', 'program:id,nama_program'])
            ->findOrFail($id);
    }
}
