<?php

namespace App\Http\Controllers\Utility\Feeder;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class KurikulumController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:utility.feeder.kurikulum.index', only: ['index']),
            new Middleware('permission:utility.feeder.kurikulum.create', only: ['create']),
            new Middleware('permission:utility.feeder.kurikulum.update', only: ['edit']),
        ];
    }

    public function index()
    {
        return inertia('utility/feeder/kurikulum/index');
    }
}
