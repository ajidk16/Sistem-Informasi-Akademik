<?php

namespace App\Http\Controllers\Tu\Surat;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class VerifikasiController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:tu.surat.verifikasi.index', only: ['index']),
            new Middleware('permission:tu.surat.verifikasi.create', only: ['create']),
            new Middleware('permission:tu.surat.verifikasi.update', only: ['edit']),
        ];
    }

    public function index()
    {
        return inertia('tu/surat/verifikasi/index');
    }
}
