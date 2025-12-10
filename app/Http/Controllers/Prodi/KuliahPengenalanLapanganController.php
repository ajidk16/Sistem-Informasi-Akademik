<?php

namespace App\Http\Controllers\Prodi;

use App\Http\Controllers\Controller;

class KuliahPengenalanLapanganController extends Controller
{
    public function index()
    {
        return inertia('prodi/kuliah-pengenalan-lapangan/index');
    }
}
