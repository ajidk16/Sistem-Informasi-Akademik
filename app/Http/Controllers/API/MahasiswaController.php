<?php

namespace App\Http\Controllers\API;

use App\Events\ReadRfidEvent;
use App\Http\Controllers\Controller;
use App\Models\MasterData\Mahasiswa\Mahasiswa;
use App\Models\MasterData\RfidLog;
use Illuminate\Http\Request;

class MahasiswaController extends Controller
{
    public function search(Request $request)
    {
        $query = $request->get('q', '');
        $perPage = $request->get('per_page', 50);
        $page = $request->get('page', 1);

        $mahasiswaQuery = Mahasiswa::with('biodata')
            ->whereAny(['nim', 'nama'], 'like', '%'.request('q').'%')
            ->orderBy('nim');

        $total = $mahasiswaQuery->count();
        $mahasiswa = $mahasiswaQuery
            ->skip(($page - 1) * $perPage)
            ->take($perPage)
            ->get();

        $transformedData = $mahasiswa->map(function ($mhs) {
            $nama = $mhs->nama ?? $mhs->biodata->nama;

            return [
                'id' => $mhs->id,
                'nama' => $mhs->biodata ? "{$mhs->nim} - {$nama}" : $mhs->nim,
                'nim' => $mhs->nim,
                'nama_lengkap' => $nama,
            ];
        });

        return response()->json([
            'data' => $transformedData,
            'has_more' => ($page * $perPage) < $total,
            'total' => $total,
            'current_page' => $page,
        ]);
    }

    public function rfid()
    {
       $rfid =  RfidLog::where('card_id',request()->card_id)->first();

       if(!$rfid){
//           RfidLog::create([
//               'card_id' => request()->card_id,
//               'mac_address' => request()->mac_address,
//               'ip_address' => request()->ip_address,
//           ]);
           ReadRfidEvent::dispatch(request()->card_id, 'success', 'RFID BERHASIL DISIMPAN');
           return "success";


       }

        ReadRfidEvent::dispatch(request()->card_id, 'error', 'RFID ALREADY EXISTS');
        return "error";
    }

    public function show($id)
    {
        $mahasiswa = Mahasiswa::with('biodata', 'status_mahasiswa')->findOrFail($id);

        return response()->json([
            'id' => $mahasiswa->id,
            'status' => $mahasiswa->status_mahasiswa ? $mahasiswa->status_mahasiswa->nama : 'Tidak Diketahui',
            'nim' => $mahasiswa->nim,
            'nama' => $mahasiswa->nama ?? $mahasiswa->biodata->nama,
            'biodata' => $mahasiswa->biodata,
        ]);
    }
}
