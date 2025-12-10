<?php

namespace Database\Seeders\Master\Referensi;

use App\Models\MasterData\Referensi\Jenjang;
use Illuminate\Database\Seeder;

class JenjangSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Jenjang::insert([
            [
                'kode' => 'S1',
                'nama' => 'Strata satu',
                'status' => true,
                'created_by' => 1,
                'updated_by' => 1,
            ],
            [
                'kode' => 'D1',
                'nama' => 'Diploma satu',
                'status' => true,
                'created_by' => 1,
                'updated_by' => 1,
            ],
        ]);
    }
}
