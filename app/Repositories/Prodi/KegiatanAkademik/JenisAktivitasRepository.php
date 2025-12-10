<?php

namespace App\Repositories\Prodi\KegiatanAkademik;

use App\Models\Prodi\KegiatanAkademik\JenisAktivitas;
use Illuminate\Support\Facades\Request;

class JenisAktivitasRepository
{
    public function getJenisAktivitas()
    {
        $currentPage = request()->input('page', 1);
        $perPage = request()->input('per_page', 10);

        $query = JenisAktivitas::query()->search(Request::input('search'));

        $data = $query->paginate($perPage, ['*'], 'page', $currentPage);

        return $data;
    }

    public function createJenisAktivitas(array $data)
    {
        return JenisAktivitas::create($data);
    }

    public function updateJenisAktivitas($id, array $data)
    {
        $jenisAktivitas = JenisAktivitas::findOrFail($id);
        $jenisAktivitas->update($data);

        return $jenisAktivitas;
    }

    public function deleteJenisAktivitas($id)
    {
        $jenisAktivitas = JenisAktivitas::findOrFail($id);

        return $jenisAktivitas->delete();
    }
}
