<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

class MigrasiSekolah extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'app:migrasi-sekolah';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Command description';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        DB::beginTransaction();
        $sekolah = DB::table('asalsekolah')->get();

        foreach ($sekolah as $s) {
            DB::table('m_referensi_sekolah')->insert([
                'kode' => $s->SekolahID,
                'nama' => $s->Nama,
                'alamat_1' => $s->Alamat1,
                'alamat_2' => $s->Alamat2,
                'kota' => $s->Kota,
                'kota_id' => $s->KotaID,
                'provinsi_id' => $s->PropinsiID,
                'kode_pos' => $s->KodePos,
                'jenis_sekolah' => $s->JenisSekolahID,
                'status' => true, // Assuming all schools are active
            ]);
        }

        DB::commit();

    }
}
