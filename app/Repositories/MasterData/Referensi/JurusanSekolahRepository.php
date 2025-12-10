<?php

namespace App\Repositories\MasterData\Referensi;

use App\Models\MasterData\Referensi\JurusanSekolah;

class JurusanSekolahRepository
{
    public function index($currentPage, $perPage)
    {

        return JurusanSekolah::select(
            'id',
            'kode',
            'nama',
            'bidang_keahlian',
            'program_studi',
            'kompetensi',
            'status'
        )
            ->search()
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();
    }

    public function store(array $data)
    {
        return JurusanSekolah::create($data);
    }

    public function update($data, $id)
    {
        $jurusanSekolah = JurusanSekolah::findOrFail($id);
        $jurusanSekolah->update($data);

        return $jurusanSekolah;
    }
}
