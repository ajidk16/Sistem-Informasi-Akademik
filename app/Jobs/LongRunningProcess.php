<?php

namespace App\Jobs;

use App\Models\MasterData\Mahasiswa\Mahasiswa;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Cache;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class LongRunningProcess implements ShouldQueue
{
    use Dispatchable, Queueable;
    public $taskId;
    public $kode;

    public $tries = 1; // sesuaikan

    public function __construct($taskId,$kode)
    {
        $this->taskId = $taskId;
        $this->kode = $kode;
    }

    public function handle()
    {
        // ambil data dari feeder
        $response = getFeeder('GetListMahasiswa', '', '', 500); // ambil 500 dulu

        if (!isset($response) || !is_array($response)) {
            Cache::put("progress:{$this->taskId}", [
                'percent' => 0,
                'status' => 'failed',
                'message' => 'Data feeder tidak ditemukan',
            ], now()->addMinutes(30));
            return;
        }
        try{



            $data = $response;
            $total = count($data);
            $done = 0;
            foreach ($data as $mhs) {
                DB::beginTransaction();
//              $mahasiswa = Mahasiswa::updateOrCreate(
//                    ['nim' => $mhs['nim']],
//                    [
//                        'pmb_id' => $pmb->id,
//                        'nama' => $mhs['nama_mahasiswa'],
//                        'biodata_id' => $pmb->biodata_id,
//                        'prodi_id' => $prodi->fakultas_id,
//                        'fakultas_id' => $pmb->prodi_id,
//                        'program_id' => $pmb->program_id,
//                        'jalur_masuk_id' => $pmb->jalur_masuk_id,
//                        'jenis_pembiayaan_id' => $pmb->jenis_pembiayaan_id,
//                        'biaya_studi_id' => $pmb->sumber_biaya_studi_id,
//                        'status_awal_id' => $pmb->jenis_pendaftar_id,
//                        'status_mahasiswa_id' => $status_mahasiswa->id, // status mahasiswa baru
//                        'status_kelompok_id' => $pmb->kelompok_id, // status kelompok baru
//                        'kampus_id' => $pmb->kampus_id,
//                        'kurikulum_id' => $request->kurikulum_id,
//                        'tahun_id' => $request->tahun_akademik_id,
//                        'created_by' => auth()->user()->id,
//                        'user_id' => $user->id,
//                    ]
//                );

    //            Log::info($mhs['nim']);
                    $mahasiswa_id = $mhs['id_mahasiswa'];
                   $detail = getFeeder('GetBiodataMahasiswa', "id_mahasiswa='$mahasiswa_id'", '', 500);
                    DB::commit();
                    $done++;
                    $percent = round(($done / $total) * 100);

                    Cache::put("progress:{$this->taskId}", [
                        'percent' => $percent,
                        'status' => 'running',
                        'processed' => $done,
                        'total' => $total,
                    ], now()->addMinutes(30));
                }

                Cache::put("progress:{$this->taskId}", [
                    'percent' => 100,
                    'status' => 'done',
                    'message' => 'Sinkronisasi selesai',
                ], now()->addMinutes(30));
        }catch (\Throwable  $e){
            Log::error($e->getMessage(). " Error ".$this->taskId);
            Cache::put("progress:{$this->taskId}", [
                'percent' => 0,
                'status' => 'failed',
                'message' => 'Error feeder '. $e->getMessage(),
            ], now()->addMinutes(30));
            return;
        }
    }
}
