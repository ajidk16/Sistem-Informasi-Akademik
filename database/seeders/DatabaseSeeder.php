<?php

namespace Database\Seeders;

use Database\Seeders\Master\FakultasSeeder;
use Database\Seeders\Master\ProdiSeeder;
use Database\Seeders\Master\ProgramSeeder;
use Database\Seeders\Master\Referensi\JenjangSeeder;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        $this->call([
            RolesSeeder::class,
            PermissionSeeder::class,
            UserSeeder::class,
            SetupGelombangPmbSeeder::class,
            JenjangSeeder::class,
            ProgramSeeder::class,
            FakultasSeeder::class,
            ProdiSeeder::class,
        ]);
    }
}
