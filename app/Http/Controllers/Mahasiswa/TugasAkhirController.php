<?php

namespace App\Http\Controllers\Mahasiswa;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class TugasAkhirController extends Controller
{
    public function index()
    {
        return inertia('mahasiswa/tugas-akhir/index');
    }
}
