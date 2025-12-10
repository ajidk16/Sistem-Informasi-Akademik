<?php

namespace Database\Seeders\Master;

use App\Models\MasterData\Fakultas;
use Illuminate\Database\Seeder;

class FakultasSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Fakultas::insert([
            [
                'kode_fakultas' => 'F001',
                'nama_fakultas' => 'Fakultas Teknik',
                'nama_institusi' => 'Universitas Teknologi',
                'pejabat_fakultas' => 'Dr. John Doe',
                'nama_jabatan' => 'Dekan',
                'status' => true,
                'created_by' => 1,
                'updated_by' => 1,

            ],
            [
                'kode_fakultas' => 'F002',
                'nama_fakultas' => 'Fakultas Ekonomi',
                'nama_institusi' => 'Universitas Ekonomi',
                'pejabat_fakultas' => 'Dr. Jane Smith',
                'nama_jabatan' => 'Dekan',
                'status' => true,
                'created_by' => 1,
                'updated_by' => 1,
            ],
        ]);
    }
}
