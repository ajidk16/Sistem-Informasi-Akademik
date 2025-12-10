<?php

namespace App\Http\Controllers\Utility\Feeder;

use App\Http\Controllers\Controller;
use App\Models\Feeder\ConfigAkun;
use App\Models\KaPmb\SetupPmb\SetupGelombangPmb;
use App\Models\MasterData\Fakultas;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class ConfigController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:utility.feeder.config.index', only: ['index']),
            new Middleware('permission:utility.feeder.config.create', only: ['create']),
            new Middleware('permission:utility.feeder.config.update', only: ['edit']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $configAkun = ConfigAkun::search()
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('utility/feeder/config/index', [
            'currentPage' => $currentPage,
            'perPage' => $perPage,
            'configAkun' => $configAkun,
            'fakultas' => getFakultas(),

        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'fakultas_id' => 'required',
            'username' => 'required',
            'password' => 'required',
            'url' => 'required',
            'port' => 'required',
        ]);
        ConfigAkun::updateOrCreate([
            'id' => $request->id,
        ],[
            'fakultas_id'  => $request->fakultas_id,
            'username'  => $request->username,
            'password'  => $request->password,
            'url'       => $request->url,
            'port'      => $request->port,
            'live'      => $request->live,
            'created_by' => auth()->user()->id,
            'updated_by' => auth()->user()->id,

        ]);

        return back();
    }
}
