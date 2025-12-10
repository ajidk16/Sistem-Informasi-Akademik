<?php

namespace App\Repositories\MasterData;

use App\Models\Baa\Kelas;
use App\Models\KaPmb\SetupPmb\FormulirPmb;
use App\Models\KaPmb\SetupPmb\SetupPmbGrade;
use App\Models\KaPmb\SetupPmb\SetupPmbStatusAwal;
use App\Models\MasterData\Fakultas;
use App\Models\MasterData\KaBaa\TahunAkademik;
use App\Models\MasterData\Kampus;
use App\Models\MasterData\Kelompok;
use App\Models\MasterData\Matakuliah\Kurikulum;
use App\Models\MasterData\Matakuliah\Matakuliah;
use App\Models\MasterData\Prodi;
use App\Models\MasterData\Program;
use App\Models\MasterData\Ruang;
use App\Models\MasterData\Referensi\Hari;
use App\Models\MasterData\Referensi\Saat;
use App\Models\MasterData\Referensi\StatusMahasiswa;
use App\Models\Prodi\KegiatanAkademik\JenisAktivitas;
use App\Models\Prodi\KegiatanAkademik\Kegiatan;
use App\Models\User;

class SetupGlobalRepository
{
    /**
     * Get all kampus data.
     *
     * @param  int|null  $limit
     * @return \Illuminate\Database\Eloquent\Collection
     */
    public function getAllKampus($limit = null)
    {
        $query = Kampus::select('id', 'kode', 'nama')->active();

        if ($limit) {
            $query->limit($limit);
        }

        return $query->get();
    }

    public function getKurikulum($limit = null)
    {
        $query = Kurikulum::select('id', 'kode', 'nama');

        if ($limit) {
            $query->limit($limit);
        }

        return $query->get();
    }

    public function getProdi($limit = null)
    {
        $query = Prodi::select('id', 'kode_prodi', 'nama_prodi')->active();

        if ($limit) {
            $query->limit($limit);
        }

        return $query->get();
    }

    public function getProgram($limit = 50)
    {
        $query = Program::select('id', 'kode', 'nama')->limit($limit);

        return $query->get();
    }

    public function getRuang($limit = 50)
    {
        $query = Ruang::select('id', 'kode', 'nama')->limit($limit);

        return $query->get();
    }

    public function getStatusAwal($limit = null)
    {
        $query = SetupPmbStatusAwal::select('id', 'kode', 'nama');

        if ($limit) {
            $query->limit($limit);
        }

        return $query->get();
    }

    public function getTahunAkademik($limit = null)
    {
        $query = TahunAkademik::select('id', 'tahun', 'nama_tahun_akademik');

        if ($limit) {
            $query->limit($limit);
        }

        return $query->get();
    }

    public function getFormulir($limit = null)
    {
        $query = FormulirPmb::select('id', 'nama');

        if ($limit) {
            $query->limit($limit);
        }

        return $query->get();
    }

    public function getJenisAktivitas($limit = null)
    {
        $query = JenisAktivitas::select('id', 'nama', 'keterangan');

        if ($limit) {
            $query->limit($limit);
        }

        return $query->get();
    }

    public function getFakultas($limit = null)
    {
        $query = Fakultas::select('id', 'kode_fakultas', 'nama_fakultas')->active();

        if ($limit) {
            $query->limit($limit);
        }

        return $query->get();
    }

    public function getPmbGrade($limit = null)
    {
        $query = SetupPmbGrade::select('id', 'grade', 'catatan');

        if ($limit) {
            $query->limit($limit);
        }

        return $query->get();
    }

    public function getKelompok($limit = null)
    {
        $query = Kelompok::select('id', 'kode', 'nama');

        if ($limit) {
            $query->limit($limit);
        }

        return $query->get();
    }

    public function getSaat($limit = null)
    {
        $query = Saat::select('id', 'nama');

        if ($limit) {
            $query->limit($limit);
        }

        return $query->get();
    }

    public function getStatusMahasiswa($limit, $keluar)
    {
        $query = StatusMahasiswa::select('id', 'kode', 'nama');
        if ($keluar) {
            $query->where('keluar', $keluar);
        }
        if ($limit) {
            $query->limit($limit);
        }

        return $query->get();
    }

    public function getKegiatanAkademik($limit = null)
    {
        $query = Kegiatan::select('id', 'nama', 'keterangan');

        if ($limit) {
            $query->limit($limit);
        }

        return $query->get();
    }

    public function getMataKuliah($limit = null)
    {
        $query = Matakuliah::with('masterMk');

        if ($limit) {
            $query->limit($limit);
        }

        return $query->get();
    }

    public function getKelas($limit = null)
    {
        $query = Kelas::select('id', 'nama');

        if ($limit) {
            $query->limit($limit);
        }

        return $query->get();
    }

    public function getHari($limit = null)
    {
        $query = Hari::select('id', 'nama');

        if ($limit) {
            $query->limit($limit);
        }

        return $query->get();
    }

    public function getDosen($limit = null)
    {
        $query = User::whereRelation('userRoles', 'name', 'DOSEN')->select('id', 'username', 'name');

        if ($limit) {
            $query->limit($limit);
        }

        return $query->get();
    }
}
