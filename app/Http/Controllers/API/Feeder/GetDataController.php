<?php

namespace App\Http\Controllers\API\Feeder;

use App\Http\Controllers\Controller;
use App\Jobs\LongRunningProcess;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;

class GetDataController extends Controller
{
    public function start(Request $request)
    {
        $taskId = Str::uuid()->toString();
        Cache::put("progress:$taskId", ['percent' => 0, 'status' => 'running'], now()->addMinutes(30));

        LongRunningProcess::dispatch($taskId, $request->kode);
        return response()->json(['task_id' => $taskId]);
    }

    public function progress($taskId)
    {
        $data = Cache::get("progress:$taskId");

        if (!$data) {
            return response()->json(['percent' => 0, 'status' => 'not_found']);
        }
        return response()->json($data);
    }
}
