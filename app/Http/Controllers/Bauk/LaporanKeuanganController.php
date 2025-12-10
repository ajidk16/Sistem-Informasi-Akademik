<?php

namespace App\Http\Controllers\Bauk;

use App\Http\Controllers\Controller;

class LaporanKeuanganController extends Controller
{
    public function index()
    {
        $tahunId = getTahunAkademik();
        $fakultasId = getFakultas();
        $kampusId = getKampus();
        $prodiId = getProdi();

        return inertia('bauk/laporan-keuangan/index', [
            'tahun_id' => $tahunId,
            'fakultas_id' => $fakultasId,
            'kampus_id' => $kampusId,
            'prodi_id' => $prodiId,
        ]);
    }
}
