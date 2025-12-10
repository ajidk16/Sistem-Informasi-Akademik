<?php

namespace Database\Seeders\Master;

use App\Models\MasterData\Referensi\Hari;
use App\Models\MasterData\Referensi\LingkupKelas;
use App\Models\MasterData\Referensi\ModeKuliah;
use Illuminate\Database\Seeder;

class RandomSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create random data for the 'hari' table
        $hari = ['senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu', 'minggu'];

        foreach ($hari as $h) {
            Hari::create([
                'nama' => $h,
                'nama_en' => $h,
                'status' => true,
            ]);
        }

        $modeKuliah = ['online', 'offline', 'hybrid'];

        foreach ($modeKuliah as $mode) {
            ModeKuliah::create([
                'nama' => $mode,
                'status' => true,
            ]);
        }

        $lingkupKuliah = ['internal', 'external', 'hybrid'];

        foreach ($lingkupKuliah as $lingkup) {
            LingkupKelas::create([
                'nama' => $lingkup,
                'status' => true,
            ]);
        }

    }
}
