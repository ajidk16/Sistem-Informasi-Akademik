<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;

class PermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // truncate the permissions table
        // Permission::query()->truncate();
        collect([
            'authorization.users.index',
            'authorization.users.create',
            'authorization.users.update',
            'authorization.users.delete',
            'authorization.roles.index',
            'authorization.roles.create',
            'authorization.roles.update',
            'authorization.roles.delete',
            'authorization.permissions.index',
            'authorization.permissions.create',
            'authorization.permissions.update',
            'authorization.permissions.delete',
            'master-data.jenis-arsip.index',
            'master-data.jenis-arsip.create',
            'master-data.jenis-arsip.update',
            'master-data.jenis-arsip.delete',
            'master-data.ip-address.index',
            'master-data.ip-address.create',
            'master-data.ip-address.update',
            'master-data.ip-address.delete',
            'master-data.identitas.index',
            'master-data.identitas.create',
            'master-data.identitas.update',
            'master-data.identitas.delete',
            'master-data.rekening.index',
            'master-data.rekening.create',
            'master-data.rekening.update',
            'master-data.rekening.delete',
            'master-data.fakultas.index',
            'master-data.fakultas.create',
            'master-data.fakultas.update',
            'master-data.fakultas.delete',
            'master-data.kelompok.index',
            'master-data.kelompok.create',
            'master-data.kelompok.update',
            'master-data.kelompok.delete',
            'master-data.program.index',
            'master-data.program.create',
            'master-data.program.update',
            'master-data.program.delete',
            'master-data.kampus.index',
            'master-data.kampus.create',
            'master-data.kampus.update',
            'master-data.kampus.delete',
            'master-data.ruang.index',
            'master-data.ruang.create',
            'master-data.ruang.update',
            'master-data.ruang.delete',
            'master-data.golongan.index',
            'master-data.golongan.create',
            'master-data.golongan.update',
            'master-data.golongan.delete',
            'master-data.referensi.jenjang.index',
            'master-data.referensi.jenjang.create',
            'master-data.referensi.jenjang.update',
            'master-data.referensi.jenjang.delete',
            'master-data.referensi.unit-organisasi.index',
            'master-data.referensi.unit-organisasi.create',
            'master-data.referensi.unit-organisasi.update',
            'master-data.referensi.unit-organisasi.delete',
            'master-data.referensi.jenis-pegawai.index',
            'master-data.referensi.jenis-pegawai.create',
            'master-data.referensi.jenis-pegawai.update',
            'master-data.referensi.jenis-pegawai.delete',
            'master-data.referensi.posisi-pegawai.index',
            'master-data.referensi.posisi-pegawai.create',
            'master-data.referensi.posisi-pegawai.update',
            'master-data.referensi.posisi-pegawai.delete',
            'master-data.referensi.status-pegawai.index',
            'master-data.referensi.status-pegawai.create',
            'master-data.referensi.status-pegawai.update',
            'master-data.referensi.status-pegawai.delete',
            'master-data.referensi.agama.index',
            'master-data.referensi.agama.create',
            'master-data.referensi.agama.update',
            'master-data.referensi.agama.delete',
            'master-data.referensi.payment-gateway.index',
            'master-data.referensi.payment-gateway.create',
            'master-data.referensi.payment-gateway.update',
            'master-data.referensi.payment-gateway.delete',
            'master-data.referensi.pendidikan-terakhir.index',
            'master-data.referensi.pendidikan-terakhir.create',
            'master-data.referensi.pendidikan-terakhir.update',
            'master-data.referensi.pendidikan-terakhir.delete',
            'master-data.matakuliah.kurikulum.index',
            'master-data.matakuliah.kurikulum.create',
            'master-data.matakuliah.kurikulum.update',
            'master-data.matakuliah.kurikulum.delete',
            'master-data.matakuliah.konsentrasi.index',
            'master-data.matakuliah.konsentrasi.create',
            'master-data.matakuliah.konsentrasi.update',
            'master-data.matakuliah.konsentrasi.delete',
            'master-data.matakuliah.jenis-mk.index',
            'master-data.matakuliah.jenis-mk.create',
            'master-data.matakuliah.jenis-mk.update',
            'master-data.matakuliah.jenis-mk.delete',
            'master-data.matakuliah.pilihan-wajib.index',
            'master-data.matakuliah.pilihan-wajib.create',
            'master-data.matakuliah.pilihan-wajib.update',
            'master-data.matakuliah.pilihan-wajib.delete',
            'master-data.matakuliah.jenis-kurikulum.index',
            'master-data.matakuliah.jenis-kurikulum.create',
            'master-data.matakuliah.jenis-kurikulum.update',
            'master-data.matakuliah.jenis-kurikulum.delete',
            'master-data.matakuliah.master-mk.index',
            'master-data.matakuliah.master-mk.create',
            'master-data.matakuliah.master-mk.update',
            'master-data.matakuliah.master-mk.delete',
            'master-data.matakuliah.matakuliah.index',
            'master-data.matakuliah.matakuliah.create',
            'master-data.matakuliah.matakuliah.update',
            'master-data.matakuliah.matakuliah.delete',

            // biaya & potongan
            'master-data.biaya.mahasiswa.index',
            'master-data.biaya.mahasiswa.create',
            'master-data.biaya.mahasiswa.update',
            'master-data.biaya.mahasiswa.delete',

            // KaPmb
            'kapmb.setup-pmb.gelombang.index',
            'kapmb.setup-pmb.gelombang.create',
            'kapmb.setup-pmb.gelombang.update',
            'kapmb.setup-pmb.gelombang.delete',

            'kapmb.setup-pmb.daftar-presenter.index',
            'kapmb.setup-pmb.daftar-presenter.create',
            'kapmb.setup-pmb.daftar-presenter.update',
            'kapmb.setup-pmb.daftar-presenter.delete',
            'kapmb.setup-pmb.daftar-presenter.show',

            'kapmb.setup-pmb.sumber-informasi.index',
            'kapmb.setup-pmb.sumber-informasi.create',
            'kapmb.setup-pmb.sumber-informasi.update',
            'kapmb.setup-pmb.sumber-informasi.delete',
            'kapmb.setup-pmb.sumber-informasi.show',

            'kapmb.setup-pmb.prasyarat-formulir.index',
            'kapmb.setup-pmb.prasyarat-formulir.create',
            'kapmb.setup-pmb.prasyarat-formulir.update',
            'kapmb.setup-pmb.prasyarat-formulir.delete',
            'kapmb.setup-pmb.prasyarat-formulir.show',

            'kapmb.setup-pmb.formulir-pmb.index',
            'kapmb.setup-pmb.formulir-pmb.create',
            'kapmb.setup-pmb.formulir-pmb.update',
            'kapmb.setup-pmb.formulir-pmb.delete',
            'kapmb.setup-pmb.formulir-pmb.show',

            'kapmb.setup-pmb.grades.index',
            'kapmb.setup-pmb.grades.create',
            'kapmb.setup-pmb.grades.update',
            'kapmb.setup-pmb.grades.delete',
            'kapmb.setup-pmb.grades.show',

            'kapmb.setup-pmb.status-awal.index',
            'kapmb.setup-pmb.status-awal.create',
            'kapmb.setup-pmb.status-awal.update',
            'kapmb.setup-pmb.status-awal.delete',
            'kapmb.setup-pmb.status-awal.show',

            'kapmb.setup-pmb.penentuan-kelulusan.index',
            'kapmb.setup-pmb.penentuan-kelulusan.create',
            'kapmb.setup-pmb.penentuan-kelulusan.update',
            'kapmb.setup-pmb.penentuan-kelulusan.delete',

            // Pmb
            'pmb.pembayaran-formulir.index',
            'pmb.pembayaran-formulir.create',
            'pmb.pembayaran-formulir.update',
            'pmb.pembayaran-formulir.delete',
            'pmb.formulir-pmb.index',
            'pmb.formulir-pmb.create',
            'pmb.formulir-pmb.update',
            'pmb.formulir-pmb.delete',

            // KaBaa
            'kabaa.tahun-akademik.index',
            'kabaa.tahun-akademik.create',
            'kabaa.tahun-akademik.update',
            'kabaa.tahun-akademik.delete',

            // baa
            'baa.mahasiswa-baru.index',
            'baa.mahasiswa-baru.create',
            'baa.mahasiswa-baru.update',
            'baa.mahasiswa-baru.delete',

            'baa.ijazah-transkrip.index',
            'baa.ijazah-transkrip.create',
            'baa.ijazah-transkrip.update',
            'baa.ijazah-transkrip.delete',

            'baa.pindah-internal.index',
            'baa.pindah-internal.create',
            'baa.pindah-internal.update',
            'baa.pindah-internal.delete',

            'baa.hitung-ipk.index',
            'baa.hitung-ipk.create',
            'baa.hitung-ipk.update',
            'baa.hitung-ipk.delete',

            'baa.kartu-tanda-mahasiswa.index',
            'baa.kartu-tanda-mahasiswa.create',
            'baa.kartu-tanda-mahasiswa.update',
            'baa.kartu-tanda-mahasiswa.delete',

            'baa.status-keluar.index',
            'baa.status-keluar.create',
            'baa.status-keluar.update',
            'baa.status-keluar.delete',

            'baa.wisuda.setup-wisuda.index',
            'baa.wisuda.setup-wisuda.create',
            'baa.wisuda.setup-wisuda.update',
            'baa.wisuda.setup-wisuda.delete',

            // KaBAA
            'kabaa.status-keluar.index',
            'kabaa.status-keluar.create',
            'kabaa.status-keluar.update',
            'kabaa.status-keluar.delete',

            // KaKeu
            'kakeu.pengaturan-biaya.index',
            'kakeu.pengaturan-biaya.create',
            'kakeu.pengaturan-biaya.update',
            'kakeu.pengaturan-biaya.delete',

            'kakeu.pengaturan-biaya-pembayaran.index',
            'kakeu.pengaturan-biaya-pembayaran.create',
            'kakeu.pengaturan-biaya-pembayaran.update',
            'kakeu.pengaturan-biaya-pembayaran.delete',

            // mahasiswa
            'mahasiswa.biodata.index',
            'mahasiswa.biodata.create',
            'mahasiswa.biodata.update',
            'mahasiswa.biodata.delete',

            'mahasiswa.ubah_password.index',
            'mahasiswa.ubah_password.create',
            'mahasiswa.ubah_password.update',
            'mahasiswa.ubah_password.delete',

            'mahasiswa.konfirmasi_pembayaran.index',
            'mahasiswa.konfirmasi_pembayaran.create',
            'mahasiswa.konfirmasi_pembayaran.update',
            'mahasiswa.konfirmasi_pembayaran.delete',

            'mahasiswa.pembayaran_online.index',
            'mahasiswa.pembayaran_online.create',
            'mahasiswa.pembayaran_online.update',
            'mahasiswa.pembayaran_online.delete',

            'mahasiswa.kartu_rencana_studi.index',
            'mahasiswa.kartu_rencana_studi.create',
            'mahasiswa.kartu_rencana_studi.update',
            'mahasiswa.kartu_rencana_studi.delete',

            'mahasiswa.presensi_mahasiswa.index',
            'mahasiswa.presensi_mahasiswa.create',
            'mahasiswa.presensi_mahasiswa.update',
            'mahasiswa.presensi_mahasiswa.delete',

            'mahasiswa.nilai_semester.index',
            'mahasiswa.nilai_semester.create',
            'mahasiswa.nilai_semester.update',
            'mahasiswa.nilai_semester.delete',

            'mahasiswa.tugas_akhir.index',
            'mahasiswa.tugas_akhir.create',
            'mahasiswa.tugas_akhir.update',
            'mahasiswa.tugas_akhir.delete',

            'mahasiswa.generate_bipot_mandiri.index',
            'mahasiswa.generate_bipot_mandiri.create',
            'mahasiswa.generate_bipot_mandiri.update',
            'mahasiswa.generate_bipot_mandiri.delete',
        ])->each(function ($permission) {
            Permission::firstOrCreate([
                'name' => $permission,
            ]);
        });
        // firstOrCreate supaya bisa dijalankan berulang tanpa error
    }
}
