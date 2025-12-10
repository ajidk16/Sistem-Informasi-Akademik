<?php

namespace App\Http\Controllers\DBPTA\Manajemen;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class KegiatanController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:dbpta.manajemen.index', only: ['index']),
            new Middleware('permission:dbpta.manajemen.create', only: ['create', 'store']),
            new Middleware('permission:dbpta.manajemen.update', only: ['edit', 'update']),
        ];
    }

    public function index()
    {
        return inertia('dbpta/manajemen/kegiatan/index');
    }

    public function create()
    {
        return inertia('dbpta/manajemen/kegiatan/create');
    }
}
