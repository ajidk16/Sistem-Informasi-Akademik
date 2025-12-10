<?php

namespace App\Http\Controllers\Baa\Wisuda;

use App\Http\Controllers\Controller;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class DaftarWisudawanController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:baa.wisuda.daftar-wisudawan.index', only: ['index']),
            new Middleware('permission:baa.wisuda.daftar-wisudawan.create', only: ['store']),
            new Middleware('permission:baa.wisuda.daftar-wisudawan.update', only: ['edit', 'update']),
            new Middleware('permission:baa.wisuda.daftar-wisudawan.delete', only: ['destroy']),
            new Middleware('permission:baa.wisuda.daftar-wisudawan.show', only: ['show']),
        ];
    }

    public function index()
    {
        return inertia('baa/wisuda/daftar-wisudawan/index', [
            'title' => 'Daftar Wisudawan',
            'description' => 'Kelola data wisudawan',
        ]);
    }
}
