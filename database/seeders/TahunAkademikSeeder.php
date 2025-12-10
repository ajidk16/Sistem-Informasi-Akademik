<?php

namespace Database\Seeders;

use Carbon\Carbon;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class TahunAkademikSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Sample data sesuai dengan form yang ditampilkan
        DB::table('m_tahun_akademik')->insert([
            [
                'prodi_id' => 1, // Asumsi sudah ada prodi dengan ID 1
                'program_id' => 1, // Asumsi sudah ada program dengan ID 1
                'tahun' => '2024/2025',
                'nama' => 'Tahun Akademik 2024/2025 Semester Ganjil',
                'semester' => 'Ganjil',

                // Waktu KRS
                'waktu_krs_mulai' => '2024-03-25',
                'waktu_krs_selesai' => '2024-03-27',

                // KRS Online
                'krs_online_mulai' => '2024-09-01',
                'krs_online_selesai' => '2024-10-22',

                // Waktu Ubah KRS
                'waktu_ubah_krs_mulai' => '2024-09-01',
                'waktu_ubah_krs_selesai' => '2024-10-30',

                // Waktu Kuliah
                'waktu_kuliah_mulai' => '2024-03-29',
                'waktu_kuliah_selesai' => '2024-07-10',

                // Waktu Bayar
                'waktu_bayar_mulai' => '2024-02-01',
                'waktu_bayar_selesai' => '2024-07-31',

                // Waktu UTS
                'waktu_uts_mulai' => '2024-05-03',
                'waktu_uts_selesai' => '2024-05-08',

                // Waktu UAS
                'waktu_uas_mulai' => '2024-07-05',
                'waktu_uas_selesai' => '2024-07-10',

                // Set Cuti
                'set_cuti' => '2024-09-01',

                // Tanggal Nilai
                'tanggal_nilai' => '2024-08-21',

                'status' => 1,
                'is_current' => 1, // Tahun akademik yang sedang aktif
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ],
            [
                'prodi_id' => 1,
                'program_id' => 1,
                'tahun' => '2023/2024',
                'nama' => 'Tahun Akademik 2023/2024 Semester Genap',
                'semester' => 'Genap',

                // Waktu KRS
                'waktu_krs_mulai' => '2024-01-15',
                'waktu_krs_selesai' => '2024-01-17',

                // KRS Online
                'krs_online_mulai' => '2024-01-15',
                'krs_online_selesai' => '2024-02-15',

                // Waktu Ubah KRS
                'waktu_ubah_krs_mulai' => '2024-01-20',
                'waktu_ubah_krs_selesai' => '2024-02-20',

                // Waktu Kuliah
                'waktu_kuliah_mulai' => '2024-02-01',
                'waktu_kuliah_selesai' => '2024-05-30',

                // Waktu Bayar
                'waktu_bayar_mulai' => '2023-12-01',
                'waktu_bayar_selesai' => '2024-05-31',

                // Waktu UTS
                'waktu_uts_mulai' => '2024-03-15',
                'waktu_uts_selesai' => '2024-03-20',

                // Waktu UAS
                'waktu_uas_mulai' => '2024-05-20',
                'waktu_uas_selesai' => '2024-05-25',

                // Set Cuti
                'set_cuti' => '2024-01-01',

                // Tanggal Nilai
                'tanggal_nilai' => '2024-06-15',

                'status' => 1,
                'is_current' => 0, // Tahun akademik sebelumnya
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ],
        ]);
    }
}
