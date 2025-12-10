<?php

namespace App\Http\Controllers\Mahasiswa;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class UbahPasswordController extends Controller
{
    public function index()
    {
        return inertia('mahasiswa/ubah-password/index');
    }
}
