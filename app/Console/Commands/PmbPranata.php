<?php

namespace App\Console\Commands;

use Illuminate\Support\Facades\DB;
use Illuminate\Console\Command;
use App\Helpers\ResponseFormatter;

class PmbPranata extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'app:pmb-pranata';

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
        $pmb = DB::table('pmb')->orderBy('TanggalBuat', 'desc')->limit(1000)->get();

        foreach ($pmb as $s) {
            $biodataData = [
                'nik' => $s->NIK,
                'nama' => $s->Nama,
                'email' => str_replace(' ', '', strtolower($s->Nama)) . "@gmail.com",
                'whatsapp' => $s->Handphone,
                'tanggal_lahir' => $s->TanggalLahir,
                'tempat_lahir' => $s->TempatLahir,
                'negara_id' => 1,
                'jenis_kelamin' => $s->Kelamin,
                'created_at' => now(),
                'updated_at' => now(),
            ];
            $nomor_aplikan = ResponseFormatter::noUrutAPL('pmb_formulir', 'APL', 'noaplikan');
            $biodata_id = DB::table('m_biodata')->insertGetId($biodataData);

            $formulirData = [
                'noaplikan' => $nomor_aplikan,
                'setup_pmb_formulir_id' => 1,
                'nama' => $s->Nama,
                'nopmb' => $nomor_aplikan,
                'jenis_sekolah_id' => 1,
                'jenis_pendaftar_id' => 1,
                'sumber_biaya_studi_id' => 1,
                'jenis_pembiayaan_id' => 1,
                'pendidikan_terakhir_id' => 1,
                'sekolah_id' => 1,
                'jurusan_sekolah_id' => 1,
                'jalur_masuk_id' => 1,
                'nisn' => random_int(1000000000, 9999999999),
                'tahun_lulus' => '2025',
                'alamat_sekolah' => "Online",
                'kampus_id' => 1,
                'prodi_id' => 1,
                'program_id' => 1,
                'kelompok_id' => 1,
                'biodata_id' => $biodata_id,
                'created_at' => now(),
                'updated_at' => now(),
            ];
            $formulir_id = DB::table('pmb_formulir')->insertGetId($formulirData);
        }

        DB::commit();
    }
}
