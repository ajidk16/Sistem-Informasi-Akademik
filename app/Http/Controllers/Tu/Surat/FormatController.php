<?php

namespace App\Http\Controllers\Tu\Surat;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class FormatController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:tu.surat.format.index', only: ['index']),
            new Middleware('permission:tu.surat.format.create', only: ['create']),
            new Middleware('permission:tu.surat.format.update', only: ['edit']),
        ];
    }

    public function index()
    {
        return inertia('tu/surat/format/index');
    }

    public function create()
    {
        return inertia('tu/surat/format/create');
    }

    public function edit()
    {
        return inertia('tu/surat/format/edit');
    }
}
