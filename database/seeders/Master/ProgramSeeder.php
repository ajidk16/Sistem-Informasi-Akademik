<?php

namespace Database\Seeders\Master;

use App\Models\MasterData\Program;
use Illuminate\Database\Seeder;

class ProgramSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Program::insert([
            [
                'kode' => 'PROG001',
                'nama' => 'Program Studi Teknik Informatika',
                'status' => true,
                'created_by' => 1,
                'updated_by' => 1,
            ],
            [
                'kode' => 'PROG002',
                'nama' => 'Program Studi Sistem Informasi',
                'status' => true,
                'created_by' => 1,
                'updated_by' => 1,
            ],
        ]);
    }
}
