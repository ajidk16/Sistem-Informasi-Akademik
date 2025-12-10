<?php

namespace Database\Seeders;

use App\Models\KaPmb\SetupPmb\SetupGelombangPmb;
use Illuminate\Database\Seeder;

class SetupGelombangPmbSeeder extends Seeder
{
    public function run(): void
    {
        $gelombangs = [
            [
                'kode' => 'GEL-2025-01',
                'nama' => 'Gelombang 1 Tahun 2025',
                'urutan' => 1,
                'digit_no_aplikan' => 10,
                'digit_no_pendaftaran' => 10,
                'tahun' => 2025,
                'tgl_pmb_from' => '2025-01-01',
                'tgl_pmb_to' => '2025-02-28',
                'tgl_usm_from' => '2025-03-01',
                'tgl_usm_to' => '2025-03-15',
                'tgl_registrasi_from' => '2025-03-16',
                'tgl_registrasi_to' => '2025-03-31',
                'tgl_pembayaran_from' => '2025-04-01',
                'tgl_pembayaran_to' => '2025-04-15',
                'tgl_pra_pkk' => '2025-04-20',
                'tgl_krs' => '2025-04-25',
                'tgl_bimbingan_akademik' => '2025-04-30',
                'tgl_perkuliahan' => '2025-05-01',
                'status' => true,
                'query_script' => null,
                'materi_sk' => '',
                'format_no_sk' => '',
                'format_no_aplikan' => '',
                'format_no_pendaftaran' => '',
                'created_by' => 1,
                'updated_by' => 1,
            ],

        ];

        foreach ($gelombangs as $gelombang) {
            SetupGelombangPmb::create($gelombang);
        }
    }
}
