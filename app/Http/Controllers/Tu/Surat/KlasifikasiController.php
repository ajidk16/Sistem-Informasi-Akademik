<?php

namespace App\Http\Controllers\Tu\Surat;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class KlasifikasiController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:tu.surat.klasifikasi.index', only: ['index']),
            new Middleware('permission:tu.surat.klasifikasi.create', only: ['create']),
            new Middleware('permission:tu.surat.klasifikasi.update', only: ['edit']),
        ];
    }
    
    public function index()
    {
        return inertia('tu/surat/klasifikasi/index');
    }
}
