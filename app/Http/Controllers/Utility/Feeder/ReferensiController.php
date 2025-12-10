<?php

namespace App\Http\Controllers\Utility\Feeder;

use App\Http\Controllers\Controller;
use App\Models\Feeder\ConfigAkun;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Http;
class ReferensiController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:utility.feeder.referensi.index', only: ['index']),
            new Middleware('permission:utility.feeder.referensi.create', only: ['create']),
            new Middleware('permission:utility.feeder.referensi.update', only: ['edit']),
        ];
    }

    public function index()
    {
       $data = getFeeder('GetListMahasiswa',"",'',2);
//       return $data;
//       return $data[0]["nama_mahasiswa"];
//
//        return $response_get->json();
        return inertia('utility/feeder/referensi/index');


    }
}
