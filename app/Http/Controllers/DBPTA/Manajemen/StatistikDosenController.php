<?php

namespace App\Http\Controllers\DBPTA\Manajemen;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class StatistikDosenController extends Controller
{
    public function index()
    {
        return inertia('dbpta/manajemen/statistik-dosen/index');
    }
}
