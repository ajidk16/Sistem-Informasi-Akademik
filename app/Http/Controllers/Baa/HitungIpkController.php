<?php

namespace App\Http\Controllers\Baa;

use App\Http\Controllers\Controller;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class HitungIpkController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:baa.hitung-ipk.index', only: ['index']),
            new Middleware('permission:baa.hitung-ipk.create', only: ['create', 'store']),
            new Middleware('permission:baa.hitung-ipk.update', only: ['edit', 'update']),
            new Middleware('permission:baa.hitung-ipk.delete', only: ['destroy']),
        ];
    }

    public function index()
    {
        return inertia('baa/hitung-ipk/index', [
            'title' => 'Hitung IPK',
            'description' => 'Kelola data hitung IPK mahasiswa',
            // dynamic setups for filters
            'setup_status_mahasiswa' => getStatusMahasiswa(),
            'setup_prodi' => getProdi(),
            'setup_kampus' => getKampus(),
            'setup_tahun_akademik' => getTahunAkademik(),
        ]);
    }
}
