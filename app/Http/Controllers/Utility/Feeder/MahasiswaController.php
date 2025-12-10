<?php

namespace App\Http\Controllers\Utility\Feeder;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class MahasiswaController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:utility.feeder.mahasiswa.index', only: ['index']),
            new Middleware('permission:utility.feeder.mahasiswa.create', only: ['create']),
            new Middleware('permission:utility.feeder.mahasiswa.update', only: ['edit']),
        ];
    }

    public function index()
    {
        return inertia('utility/feeder/mahasiswa/index');
    }
}
