<?php

namespace App\Repositories\Prodi\KegiatanAkademik;

use App\Models\Prodi\KegiatanAkademik\Kegiatan;

class KegiatanRepository
{
    public function getKegiatan($currentPage, $perPage, $tahun_akademik = null)
    {
        $query = Kegiatan::with(['fakultas:id,kode_fakultas,nama_fakultas', 'tahunAkademik:id,nama_tahun_akademik', 'jenisAktivitas:id,nama,kode'])->search()->latest();

        $query->where('tahun_akademik_id', $tahun_akademik);

        $data = $query->paginate($perPage, ['*'], 'page', $currentPage)->withQueryString();

        return $data;
    }

    public function createKegiatan(array $data)
    {
        return Kegiatan::create($data);
    }

    public function updateKegiatan($id, array $data)
    {
        $kegiatan = Kegiatan::findOrFail($id);
        $kegiatan->update($data);

        return $kegiatan;
    }

    public function deleteKegiatan($id)
    {
        $kegiatan = Kegiatan::findOrFail($id);

        return $kegiatan->delete();
    }
}
