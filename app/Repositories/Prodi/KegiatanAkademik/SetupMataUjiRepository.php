<?php

namespace App\Repositories\Prodi\KegiatanAkademik;

use App\Models\Prodi\KegiatanAkademik\SetupMataUji;
use Illuminate\Support\Facades\DB;

class SetupMataUjiRepository
{
    public function getSetupMataUji($currentPage, $perPage, $kampus_id = null, $kegiatan_id = null)
    {
        $query = SetupMataUji::query()->with(['kampus', 'kegiatan']);

        $query->where('kampus_id', $kampus_id);

        $query->where('kegiatan_id', $kegiatan_id);

        $data = $query->paginate($perPage, ['*'], 'page', $currentPage)->withQueryString();

        return $data;
    }

    public function createSetupMataUji(array $data)
    {
        return SetupMataUji::create($data);
    }

    public function updateSetupMataUji($id, array $data)
    {
        $setupMataUji = SetupMataUji::find($id);
        DB::beginTransaction();
        try {
            if ($setupMataUji) {
                $setupMataUji->update($data);
                DB::commit();

                return $setupMataUji;
            }
        } catch (\Exception $e) {
            DB::rollBack();
        }

        return null;
    }
}
