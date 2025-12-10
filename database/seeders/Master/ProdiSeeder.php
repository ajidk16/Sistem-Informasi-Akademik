<?php

namespace Database\Seeders\Master;

use App\Models\MasterData\Prodi;
use Illuminate\Database\Seeder;

class ProdiSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Prodi::insert([
            [
                'kode_prodi' => 'PRODI001',
                'nama_prodi' => 'Program Studi Teknik Informatika',
                'fakultas_id' => 1,
                'nama_inggris' => 'Informatics Engineering',
                'jenjang' => 'S1',
                'gelar' => 'S.T.',
                'format_nim' => 'NIM-2024-2029',
                'format_ijazah' => 'IJAZAH-2024-2029',
                'file_ijazah' => 'ijazah.pdf',
                'format_sk' => 'SK-2024-2029',
                'format_no_surat_jurusan' => 'SURAT-2024-2029',
                'gunakan_nim_sementara' => true,
                'dapat_pindah_ke_prodi' => true,
                'nama_sesi' => 'Sesi 1',
                'cek_prasyarat' => true,
                'total_sks_lulus' => 144,
                'default_sks' => 144,
                'default_jumlah_kehadiran' => 80,
                'kode_prodi_dikti' => 'PRODI001',
                'pajak_honor_dosen' => 0,
                'tidak_aktif' => false,
                'nama_pejabat' => 'Dr. John Doe',
                'nama_jabatan' => 'Kepala Program Studi',
                'normal_studi' => 4,
                'batas_studi' => 6,
                'jml_sesi_tahun' => 2,
                'no_sk_dikti' => 'SK-12345',
                'tanggal_sk_dikti' => '2020-01-01',
                'no_sk_ban' => 'SK-67890',
                'tanggal_sk_ban' => '2020-01-01',
                'akreditasi' => 'A',
                'status' => true,
                'created_by' => 1,
                'updated_by' => 1,
            ],
            [
                'kode_prodi' => 'PRODI002',
                'nama_prodi' => 'Program Studi Sistem Informasi',
                'fakultas_id' => 1,
                'nama_inggris' => 'Information Systems',
                'jenjang' => 'S1',
                'gelar' => 'S.Kom.',
                'format_nim' => 'NIM-2024-2029',
                'format_ijazah' => 'IJAZAH-2024-2029',
                'file_ijazah' => 'ijazah.pdf',
                'format_sk' => 'SK-2024-2029',
                'format_no_surat_jurusan' => 'SURAT-2024-2029',
                'gunakan_nim_sementara' => true,
                'dapat_pindah_ke_prodi' => true,
                'nama_sesi' => 'Sesi 1',
                'cek_prasyarat' => true,
                'total_sks_lulus' => 144,
                'default_sks' => 144,
                'default_jumlah_kehadiran' => 80,
                'kode_prodi_dikti' => 'PRODI002',
                'pajak_honor_dosen' => 0,
                'tidak_aktif' => false,
                'nama_pejabat' => 'Dr. Jane Smith',
                'nama_jabatan' => 'Kepala Program Studi',
                'normal_studi' => 4,
                'batas_studi' => 6,
                'jml_sesi_tahun' => 2,
                'no_sk_dikti' => 'SK-54321',
                'tanggal_sk_dikti' => '2020-01-01',
                'no_sk_ban' => 'SK-09876',
                'tanggal_sk_ban' => '2020-01-01',
                'akreditasi' => 'B',
                'status' => true,
                'created_by' => 1,
                'updated_by' => 1,
            ],
        ]);
    }
}
