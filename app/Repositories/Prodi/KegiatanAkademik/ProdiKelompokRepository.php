<?php

namespace App\Repositories\Prodi\KegiatanAkademik;

use App\Models\Prodi\KegiatanAkademik\ProdiKelompok;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class ProdiKelompokRepository
{
    public function getProdiKelompok($currentPage, $perPage, $kegiatanId = null, $kampusId = null, $tahunId = null)
    {
        $query = ProdiKelompok::query()->with(['kegiatan', 'kampus', 'tahun'])
            ->when($kegiatanId,function($q) use ($kegiatanId) {
                $q->where('kegiatan_id', $kegiatanId);
            })
            ->when($kampusId,function($q) use ($kampusId) {
                $q->where('kampus_id', $kampusId);
            })
            ->when($tahunId,function($q) use ($tahunId) {
                $q->where('tahun_id', $tahunId);
            });

        // if ($kegiatanId) {
        //     $query->where('kegiatan_id', $kegiatanId);
        // }

        // if ($kampusId) {
        //     $query->where('kampus_id', $kampusId);
        // }

        // if ($tahunId) {
        //     $query->where('tahun_id', $tahunId);
        // }

        return $query->paginate($perPage, ['*'], 'page', $currentPage)->withQueryString();
    }

    public function createProdiKelompok(array $data)
    {
        DB::beginTransaction();
        try {
            $prodiKelompok = ProdiKelompok::create($data);
            DB::commit();

            return $prodiKelompok;
        } catch (\Exception $e) {
            DB::rollBack();
            throw ValidationException::withMessages([
                'message' => 'Gagal menyimpan data : '.$e->getMessage(),
            ]);
        }
    }

    public function updateProdiKelompok($id, array $data)
    {
        DB::beginTransaction();
        try {
            $prodiKelompok = ProdiKelompok::find($id);
            if ($prodiKelompok) {
                $prodiKelompok->update($data);
                DB::commit();

                return $prodiKelompok;
            }
        } catch (\Exception $e) {
            DB::rollBack();
            throw ValidationException::withMessages([
                'message' => 'Gagal menyimpan data : '.$e->getMessage(),
            ]);
        }

        return null;
    }
}
