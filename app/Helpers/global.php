<?php

use App\Models\MasterData\Referensi\Agama;
use App\Models\MasterData\Referensi\Negara;
use App\Models\MasterData\Referensi\Pekerjaan;
use App\Models\MasterData\Referensi\PendidikanTerakhir;
use App\Models\MasterData\Referensi\Penghasilan;
use App\Models\MasterData\Referensi\Provinsi;
use App\Models\MasterData\Referensi\TempatTinggal;
use App\Models\MasterData\Referensi\Transportasi;
use App\Repositories\MasterData\SetupGlobalRepository;

if (! function_exists('getKampus')) {
    function getKampus($limit = 50)
    {
        $repo = new SetupGlobalRepository;

        return $repo->getAllKampus($limit);
    }
}

if (! function_exists('getProdi')) {
    function getProdi($limit = null)
    {
        $repo = new SetupGlobalRepository;

        return $repo->getProdi($limit ?? 50);
    }
}
if (! function_exists('getRuang')) {
    function getRuang($limit = null)
    {
        $repo = new SetupGlobalRepository;

        return $repo->getRuang($limit ?? 50);
    }
}

if (! function_exists('getProgram')) {
    function getProgram($limit = null)
    {
        $repo = new SetupGlobalRepository;

        return $repo->getProgram($limit ?? 50);
    }
}

if (! function_exists('getStatusAwal')) {
    function getStatusAwal($limit = null)
    {
        $repo = new SetupGlobalRepository;

        return $repo->getStatusAwal($limit ?? 50);
    }
}

if (! function_exists('getTahunAkademik')) {
    function getTahunAkademik($limit = null)
    {
        $repo = new SetupGlobalRepository;

        return $repo->getTahunAkademik($limit ?? 50);
    }
}

if (! function_exists('getFormulir')) {
    function getFormulir($limit = null)
    {
        $repo = new SetupGlobalRepository;

        return $repo->getFormulir($limit ?? 50);
    }
}

if (! function_exists('getKurikulum')) {
    function getKurikulum($limit = null)
    {
        $repo = new SetupGlobalRepository;

        return $repo->getKurikulum($limit ?? 50);
    }
}

if (! function_exists('getJenisAktivitas')) {
    function getJenisAktivitas($limit = null)
    {
        $repo = new SetupGlobalRepository;

        return $repo->getJenisAktivitas($limit ?? 50);
    }
}

if (! function_exists('getFakultas')) {
    function getFakultas($limit = null)
    {
        $repo = new SetupGlobalRepository;

        return $repo->getFakultas($limit ?? 50);
    }
}

if (! function_exists('getPmbGrade')) {
    function getPmbGrade($limit = null)
    {
        $repo = new SetupGlobalRepository;

        return $repo->getPmbGrade($limit ?? 50);
    }
}

if (! function_exists('getKelompok')) {
    function getKelompok($limit = null)
    {
        $repo = new SetupGlobalRepository;

        return $repo->getKelompok($limit ?? 50);
    }
}

if (! function_exists('getSaat')) {
    function getSaat($limit = null)
    {
        $repo = new SetupGlobalRepository;

        return $repo->getSaat($limit ?? 50);
    }
}

if (! function_exists('getStatusMahasiswa')) {
    function getStatusMahasiswa($limit = 50, $keluar = null)
    {
        $repo = new SetupGlobalRepository;

        return $repo->getStatusMahasiswa($limit, $keluar);
    }
}

if (! function_exists('getKegiatanAkademik')) {
    function getKegiatanAkademik($limit = null)
    {
        $repo = new SetupGlobalRepository;

        return $repo->getKegiatanAkademik($limit ?? 50);
    }
}

if (! function_exists('getMatakuliah')) {
    function getMatakuliah($limit = null)
    {
        $repo = new SetupGlobalRepository;

        return $repo->getMatakuliah($limit ?? 50);
    }
}

if (! function_exists('getKelas')) {
    function getKelas($limit = null)
    {
        $repo = new SetupGlobalRepository;

        return $repo->getKelas($limit ?? 50);
    }
}

if (! function_exists('getHari')) {
    function getHari($limit = null)
    {
        $repo = new SetupGlobalRepository;

        return $repo->getHari($limit ?? 50);
    }
}

if (! function_exists('getDosen')) {
    function getDosen($limit = null)
    {
        $repo = new SetupGlobalRepository;

        return $repo->getDosen($limit ?? 50);
    }
}

if (! function_exists('getMatakuliah')) {
    function getMatakuliah($limit = null)
    {
        $repo = new SetupGlobalRepository;

        return $repo->getMatakuliah($limit ?? 50);
    }
}

if (! function_exists('random6Code')) {
    function random6Code()
    {
        $numbers = '123456789';      // tanpa 0
        $letters = 'ABCDEFGHIJKLMNPQRSTUVWXYZ'; // tanpa O
        $mix = $numbers . $letters;

        // Random tentukan apakah pakai 0 atau O (tidak boleh dua-duanya)
        $useZero = (bool) random_int(0, 1);

        if ($useZero) {
            // Tambah 0, tapi hapus O
            $chars = $numbers . '0' . str_replace('O', '', $letters);
        } else {
            // Pakai O, tapi hapus 0
            $chars = $letters . $numbers;
        }

        // Random shuffle dan ambil 6 karakter
        return substr(str_shuffle($chars), 0, 6);
    }
}

if (! function_exists('getAgama')) {
    function getAgama($limit = null)
    {
        $query = Agama::select('id', 'kode', 'nama');

        if ($limit) {
            $query->limit($limit);
        }

        return $query->get();
    }
}

if (! function_exists('getNegara')) {
    function getNegara($limit = null)
    {
        $query = Negara::select('id', 'kode', 'nama');

        if ($limit) {
            $query->limit($limit);
        }

        return $query->get();
    }
}

if (! function_exists('getProvinsi')) {
    function getProvinsi($limit = null)
    {
        $query = Provinsi::select('id', 'name');

        if ($limit) {
            $query->limit($limit);
        }

        return $query->get();
    }
}

if (! function_exists('getPenghasilan')) {
    function getPenghasilan($limit = null)
    {
        $query = Penghasilan::select('id', 'nama');

        if ($limit) {
            $query->limit($limit);
        }

        return $query->get();
    }
}

if (! function_exists('getPekerjaan')) {
    function getPekerjaan($limit = null)
    {
        $query = Pekerjaan::select('id', 'kode', 'nama');

        if ($limit) {
            $query->limit($limit);
        }

        return $query->get();
    }
}

if (!function_exists('getPendidikan')) {
    function getPendidikan($limit = null)
    {
        $query = PendidikanTerakhir::select('id', 'kode', 'nama', 'status');

        if ($limit) {
            $query->limit($limit);
        }

        return $query->get();
    }
}

if (! function_exists('getTempatTinggal')) {
    function getTempatTinggal($limit = null)
    {
        $query = TempatTinggal::select('id', 'kode', 'nama')->where('status', 1);

        if ($limit) {
            $query->limit($limit);
        }

        return $query->get();
    }
}

if (!function_exists('getTransportasi')) {
    function getTransportasi($limit = null)
    {
        $query = Transportasi::select('id', 'nama')->where('status', 1);

        if ($limit) {
            $query->limit($limit);
        }

        return $query->get();
    }
}
