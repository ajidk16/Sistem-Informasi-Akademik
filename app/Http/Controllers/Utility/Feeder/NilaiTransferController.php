<?php

namespace App\Http\Controllers\Utility\Feeder;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\Middleware;

class NilaiTransferController extends Controller
{
    public static function middleware()
    {
        return [
            new Middleware('permission:utility.feeder.nilai-transfer.index', only: ['index']),
            new Middleware('permission:utility.feeder.nilai-transfer.create', only: ['create']),
            new Middleware('permission:utility.feeder.nilai-transfer.update', only: ['edit']),
        ];
    }

    public function index()
    {
        return inertia('utility/feeder/nilai-transfer/index');
    }
}
