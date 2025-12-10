<?php

namespace App\Repositories\Prodi\KegiatanAkademik;

use App\Models\Prodi\KegiatanAkademik\Presensi;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class PresensiRepository
{
    public function getPresensi($currentPage, $perPage, $kelompokId = null)
    {
        $query = Presensi::with(['kegiatan'])->where('kegiatan_kelompok_id', $kelompokId);

        return $query->paginate($perPage, ['*'], 'page', $currentPage)->withQueryString();
    }

    public function listHadir($currentPage, $perPage, $kelompokId = null)
    {
        $query = Presensi::with(['kegiatan.tahunAkademik'])->where('hadir', true)->latest();

        // if ($kelompokId) {
        // }
        $query->where('kegiatan_kelompok_id', $kelompokId);

        return $query->paginate($perPage, ['*'], 'page', $currentPage)->withQueryString();
    }

    public function createPresensi(array $data)
    {

        return Presensi::create($data);
        // DB::beginTransaction();
        // try {
        //     DB::commit();
        //     return $presenter;
        // } catch (\Exception $e) {
        //     DB::rollBack();
        //     return null;
        // }
    }

    public function updatePresensi($id, array $data)
    {
        DB::beginTransaction();
        try {
            $presenter = Presensi::find($id);
            if ($presenter) {
                $presenter->update($data);
                DB::commit();

                return $presenter;
            }
        } catch (\Exception $e) {
            DB::rollBack();
            throw ValidationException::withMessages([
                'message' => 'Gagal menyimpan data : '.$e->getMessage(),
            ]);

        }

    }

    public function deletePresenter($id)
    {
        DB::beginTransaction();
        try {
            $presenter = Presensi::find($id);
            if ($presenter) {
                $presenter->delete();
                DB::commit();

                return true;
            }
        } catch (\Exception $e) {
            DB::rollBack();
            throw ValidationException::withMessages([
                'message' => 'Gagal menyimpan data : '.$e->getMessage(),
            ]);
        }
    }
}
