<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\MasterData\Kampus;
use Illuminate\Http\Request;

class KampusController extends Controller
{
    /**
     * Search kampus data with pagination.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function search(Request $request)
    {
        $query = $request->get('q', '');
        $page = $request->get('page', 1);
        $perPage = $request->get('per_page', 50);

        // dd($query);

        $kampus = Kampus::query()
            ->select('id', 'kode', 'nama', 'status')
            ->when($query, function ($q) use ($query) {
                $q->where(function ($subQuery) use ($query) {
                    $subQuery->where('nama', 'LIKE', "%{$query}%")
                        ->orWhere('kode', 'LIKE', "%{$query}%");
                });
            })
            ->where('status', true) // Only active kampus
            ->orderBy('nama')
            ->paginate($perPage, ['*'], 'page', $page);

        return response()->json([
            'data' => $kampus->items(),
            // 'has_more' => $kampus->hasMorePages(),
            // 'total' => $kampus->total(),
            // 'current_page' => $kampus->currentPage(),
            // 'per_page' => $kampus->perPage()
        ]);
    }

    /**
     * Get all kampus for initial load (limited).
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function index()
    {
        $kampus = Kampus::select('id', 'kode', 'nama')
            ->where('status', true)
            ->orderBy('nama')
            ->limit(20)
            ->get();

        return response()->json([
            'data' => $kampus,
            'total' => $kampus->count(),
        ]);
    }
    public function snapshot(Request $req)
    {
        // Load average (1 min)
        $loadArr = sys_getloadavg();
        $load1 = $loadArr[0];

        // CPU count (nproc)
        $cpuCount = (int) trim(shell_exec('nproc 2>/dev/null')) ?: null;
        // Hostname
        $hostname = gethostname() ?: php_uname('n') ?: trim(@shell_exec('hostname 2>/dev/null')) ?: null;

// OS (Pretty Name)
        $os = null;
        if (is_readable('/etc/os-release')) {
            $osRelease = file('/etc/os-release', FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
            foreach ($osRelease as $line) {
                if (strpos($line, 'PRETTY_NAME=') === 0) {
                    $os = trim(explode('=', $line, 2)[1], "\"'");
                    break;
                }
            }
        }
        $os = $os ?: trim(@shell_exec('lsb_release -ds 2>/dev/null')) ?: php_uname('s');

// Kernel
        $kernel = php_uname('r') ?: trim(@shell_exec('uname -r 2>/dev/null')) ?: null;
        // Memory: baca /proc/meminfo
        $memInfo = @file_get_contents('/proc/meminfo');
        $memTotal = $memAvailable = null;
        if ($memInfo) {
            preg_match('/MemTotal:\s+(\d+) kB/i', $memInfo, $m);
            preg_match('/MemAvailable:\s+(\d+) kB/i', $memInfo, $a);
            $memTotal = isset($m[1]) ? (int)$m[1] * 1024 : null;       // bytes
            $memAvailable = isset($a[1]) ? (int)$a[1] * 1024 : null;   // bytes
        }

        $memUsed = ($memTotal !== null && $memAvailable !== null) ? ($memTotal - $memAvailable) : null;
        $memUsagePercent = ($memTotal && $memUsed !== null) ? round($memUsed / $memTotal * 100, 1) : null;

        // Disk (root)
        $diskTotal = @disk_total_space('/') ?: null;
        $diskFree  = @disk_free_space('/') ?: null;
        $diskUsed  = ($diskTotal !== null && $diskFree !== null) ? ($diskTotal - $diskFree) : null;
        $diskUsagePercent = ($diskTotal && $diskUsed !== null) ? round($diskUsed / $diskTotal * 100, 1) : null;

        // Uptime (human)
        $uptime = trim(shell_exec('uptime -p 2>/dev/null')) ?: null;

        // Processes count
        $processes = (int) trim(shell_exec('ps aux 2>/dev/null | wc -l'));

        // Network snapshot: baca /proc/net/dev (bytes received/transmitted per interface)
        $net = [];
        $netRaw = @file_get_contents('/proc/net/dev');
        if ($netRaw) {
            foreach (explode("\n", $netRaw) as $line) {
                if (strpos($line, ':') === false) continue;
                [$iface, $data] = array_map('trim', explode(':', $line, 2));
                $cols = preg_split('/\s+/', trim($data));
                // kolom: receive bytes = cols[0], transmit bytes = cols[8]
                $net[$iface] = [
                    'rx_bytes' => (int) ($cols[0] ?? 0),
                    'tx_bytes' => (int) ($cols[8] ?? 0),
                ];
            }
        }

        return response()->json([
            'load1' => (float)$load1,
            'cpu_count' => $cpuCount,
            'memory' => [
                'total' => $memTotal,
                'available' => $memAvailable,
                'used' => $memUsed,
                'used_percent' => $memUsagePercent,
            ],
            'disk' => [
                'total' => $diskTotal,
                'free'  => $diskFree,
                'used'  => $diskUsed,
                'used_percent' => $diskUsagePercent,
            ],
            'server'     => [
                'hostname'    => $hostname,
                'os'          => $os,
                'kernel'      => $kernel,
                'loadAverage' => $loadArr,
            ],
            'uptime' => $uptime,
            'processes' => $processes,
            'network' => $net,
            'timestamp' => now()->toIso8601String(),
        ]);
    }
}
