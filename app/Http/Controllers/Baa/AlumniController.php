<?php

namespace App\Http\Controllers\Baa;

use App\Http\Controllers\Controller;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class AlumniController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:baa.alumni.index', only: ['index']),
            new Middleware('permission:baa.alumni.create', only: ['create', 'store']),
            new Middleware('permission:baa.alumni.update', only: ['edit', 'update']),
            new Middleware('permission:baa.alumni.delete', only: ['destroy']),
        ];
    }

    public function index()
    {

        return inertia('baa/alumni/index', [
            'title' => 'Alumni',
            'prodi' => getProdi(),
            'program' => getProgram(),
            'description' => 'Kelola data alumni mahasiswa',
        ]);
    }
}
