<?php

namespace App\Http\Controllers\RolePermission\Rfid;

use App\Http\Controllers\Controller;
use App\Models\MasterData\RfidLog;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class LogController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:authorization.rfid.log.index', only: ['index']),
            new Middleware('permission:authorization.rfid.log.create', only: ['create', 'store']),
            new Middleware('permission:authorization.rfid.log.update', only: ['edit', 'update']),
            new Middleware('permission:authorization.rfid.log.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);
        //  get permissions
        $logs = RfidLog::select('id', 'card_id','mac_address','ip_address','created_at')
            ->where('card_id', 'like', '%'.$request->search.'%')
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        // render view
        return inertia('authorization/rfid/logs/index', [
            'logs' => $logs,
            'currentPage' => $currentPage,
            'perPage' => $perPage
        ]);
    }

    public function destroy($id)
    {
        // delete permissions data
        $log = RfidLog::find($id);
        $log->delete();

        // render view
        return back();
    }
}
