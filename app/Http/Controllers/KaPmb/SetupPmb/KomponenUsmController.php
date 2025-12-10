<?php

namespace App\Http\Controllers\KaPmb\SetupPmb;

use App\Http\Controllers\Controller;
use App\Models\KaPmb\SetupPmb\KomponenUsm;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class KomponenUsmController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:kapmb.setup-pmb.komponen-usm.index', only: ['index']),
            new Middleware('permission:kapmb.setup-pmb.komponen-usm.create', only: ['create', 'store']),
            new Middleware('permission:kapmb.setup-pmb.komponen-usm.update', only: ['edit', 'update']),
            new Middleware('permission:kapmb.setup-pmb.komponen-usm.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = request()->input('page', 1);
        $perPage = request()->input('per_page', 10);

        $query = KomponenUsm::query()->search();

        $data = $query->paginate($perPage, ['*'], 'page', $currentPage);

        return inertia('kapmb/setup-pmb/komponen-usm/index', [
            'komponenUsm' => $data,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }
}
