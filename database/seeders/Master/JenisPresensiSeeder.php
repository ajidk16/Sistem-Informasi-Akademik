<?php

namespace Database\Seeders\Master;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class JenisPresensiSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('m_jenis_presensi')->insert([
            [
                'kode' => 'H',
                'nama' => 'Hadir',
                'nilai' => 1,
                'chr' => 51,
                'status' => true,
            ],
            [
                'kode' => 'I',
                'nama' => 'Ijin',
                'nilai' => 1,
                'chr' => 38,
                'status' => true,
            ],
            [
                'kode' => 'S',
                'nama' => 'Sakit',
                'nilai' => 1,
                'chr' => 58,
                'status' => true,
            ],
            [
                'kode' => 'M',
                'nama' => 'Mangkir',
                'nilai' => 0,
                'chr' => 53,
                'status' => true,
            ],
            [
                'kode' => '0',
                'nama' => 'Kosong',
                'nilai' => 0,
                'chr' => 0,
                'status' => true,
            ],
        ]);
    }
}
