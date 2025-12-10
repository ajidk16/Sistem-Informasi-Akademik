<?php

namespace App\Repositories\Prodi;

use App\Models\MasterData\Matakuliah\Matakuliah;
use App\Models\Prodi\JadwalKuliah;
use App\Models\Prodi\JadwalMengajar;
use App\Models\Trx\Krs;
use App\Models\Trx\PresensiMahasiswa;
use Illuminate\Support\Facades\DB;
use PhpParser\Node\Stmt\TryCatch;

class JadwalKuliahRepository
{
    public function getJadwalKuliah($currentPage, $perPage, $filters = [])
    {
        $requiredFilters = [
            'tahun_akademik_id',
            'prodi_id',
            // 'fakultas_id',
            'kampus_id',
        ];

        $cleanedFilters = array_filter($filters);

        $missingKeys = array_diff($requiredFilters, array_keys($cleanedFilters));
        $allRequiredFiltersPresent = empty($missingKeys);

        $query = JadwalKuliah::query()
            ->with(['ruang', 'dosen.userRoles', 'matakuliah.masterMk', 'kelas', 'program', 'hari']);

        $query->when($allRequiredFiltersPresent, function ($q) use ($cleanedFilters) {
            return $q->where($cleanedFilters);
        }, function ($q) {
            return $q->whereRaw('1 = 0');
        });

        return $query->paginate($perPage, ['*'], 'page', $currentPage);
    }

    public function filterMengajarDosen($currentPage, $perPage, $filters = [])
    {
        $requiredFilters = [
            'tahun_akademik_id',
            'prodi_id',
            'fakultas_id',
            'kampus_id',
        ];

        $cleanedFilters = array_filter($filters);

        $missingKeys = array_diff($requiredFilters, array_keys($cleanedFilters));
        $allRequiredFiltersPresent = empty($missingKeys);

        $query = JadwalKuliah::query()
            ->with(['ruang', 'dosen.userRoles', 'matakuliah.masterMk', 'kelas', 'program', 'hari']);

        $query->when($allRequiredFiltersPresent, function ($q) use ($cleanedFilters) {
            return $q->where($cleanedFilters);
        }, function ($q) {
            return $q->whereRaw('1 = 0');
        });

        return $query->paginate($perPage, ['*'], 'page', $currentPage);
    }

    public function findMengajarDosen($id)
    {
        return JadwalKuliah::with(['dosen.userRoles', 'matakuliah.masterMk', 'tahunAkademik', 'kelas', 'program', 'prodi'])
            ->findOrFail($id);
    }

    public function filterJadwalMengajar($id)
    {
        try {
            return JadwalMengajar::with('dosen', 'tahunAkademik', 'jadwalKuliah')->where('jadwal_kuliah_id', $id)->get();
        } catch (\Exception $e) {
            throw new \Exception('Status mahasiswa baru tidak ditemukan.');
        }
    }

    public function getTrxKrs($currentPage = 1, $perPage = 10, $filters = [])
    {
        $requiredFilters = [
            'jadwal_id'
        ];

        $cleanedFilters = array_filter($filters);

        $missingKeys = array_diff($requiredFilters, array_keys($cleanedFilters));
        $allRequiredFiltersPresent = empty($missingKeys);

        $query = Krs::query()
            ->with(['khs', 'dosen', 'jadwal', 'mk', 'mahasiswa', 'presensiMahasiswa']);

        $query->when($allRequiredFiltersPresent, function ($q) use ($cleanedFilters) {
            return $q->where($cleanedFilters);
        }, function ($q) {
            return $q->whereRaw('1 = 0');
        });

        return $query->paginate($perPage, ['*'], 'page', $currentPage);
    }

    public function getTrxKrsById($id)
    {
        return Krs::with(['khs', 'dosen', 'jadwal', 'mk', 'mahasiswa', 'presensiMahasiswa'])->findOrFail($id);
    }

    public function getJenisPresensi()
    {
        $data = DB::table('m_jenis_presensi')->select('id', 'kode', 'nama', 'nilai', 'chr')->where('status', true)->get();

        return $data;
    }

    public function jadwalMengajarById($id)
    {
        return JadwalMengajar::with('dosen', 'tahunAkademik', 'jadwalKuliah')->findOrFail($id);
    }

    public function createJadwalKuliah(array $data)
    {
        $matakuliah = Matakuliah::with(['masterMk'])->find($data['matakuliah_id']);
        $data['mk_kode'] = $matakuliah->masterMk->kode ?? '';
        $data['nama'] = $matakuliah->masterMk->nama ?? '';

        $dataRages = [
            'tanggal',
            'tanggal_uts',
            'tanggal_uas',
        ];

        foreach ($dataRages as $field) {
            if (isset($data[$field])) {
                $data[$field . '_mulai'] = $data[$field]['from'] ?? null;
                $data[$field . '_selesai'] = $data[$field]['to'] ?? null;
            } else {
                $data[$field . '_mulai'] = null;
                $data[$field . '_selesai'] = null;
            }
            unset($data[$field]);
        }

        return JadwalKuliah::create($data);
    }

    public function findJadwalKuliahById(string $id)
    {
        return JadwalKuliah::find($id);
    }

    public function updateJadwalKuliah(string $id, array $data)
    {
        $matakuliah = Matakuliah::with(['masterMk'])->find($data['matakuliah_id']);
        $data['mk_kode'] = $matakuliah->masterMk->kode ?? '';
        $data['nama'] = $matakuliah->masterMk->nama ?? '';

        $dataRages = [
            'tanggal',
            'tanggal_uts',
            'tanggal_uas',
        ];

        foreach ($dataRages as $field) {
            if (isset($data[$field])) {
                $data[$field . '_mulai'] = $data[$field]['from'] ?? null;
                $data[$field . '_selesai'] = $data[$field]['to'] ?? null;
            } else {
                $data[$field . '_mulai'] = null;
                $data[$field . '_selesai'] = null;
            }
            unset($data[$field]);
        }

        // JadwalKuliah::find($id);
        // JadwalKuliah::findOrFail($id);

        return JadwalKuliah::where('id', $id)->update($data);
    }

    public function deleteJadwalKuliah(string $id)
    {
        return JadwalKuliah::where('id', $id)->delete();
    }
}
