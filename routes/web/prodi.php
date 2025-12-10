<?php

use App\Http\Controllers\Prodi\BeasiswaController;
use App\Http\Controllers\Prodi\CetakKartu\CetakUasController;
use App\Http\Controllers\Prodi\CetakKartu\CetakUtsController;
use App\Http\Controllers\Prodi\JadwalKuliahController;
use App\Http\Controllers\Prodi\KegiatanAkademik\JenisAktivitasController;
use App\Http\Controllers\Prodi\KegiatanAkademik\KegiatanController;
use App\Http\Controllers\Prodi\KegiatanAkademik\PresensiController;
use App\Http\Controllers\Prodi\KegiatanAkademik\ProdiKelompokController;
use App\Http\Controllers\Prodi\KegiatanAkademik\ProdiSertifikatController;
use App\Http\Controllers\Prodi\KegiatanAkademik\SetupMataUjiController;
use App\Http\Controllers\Prodi\KrsMahasiswaController;
use App\Http\Controllers\Prodi\KuliahPengenalanLapanganController;
use App\Http\Controllers\Prodi\PenilaianController;
use App\Http\Controllers\Prodi\Penjadwalan\UasController;
use App\Http\Controllers\Prodi\Penjadwalan\UtsController;
use App\Http\Controllers\Prodi\PresensiMengajarDosenController;
use App\Http\Controllers\Prodi\RemedialController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::prefix('prodi')->name('prodi.')->group(function () {
    Route::resource('beasiswa', BeasiswaController::class)->except(['show', 'destroy']);
    Route::prefix('beasiswa')->name('beasiswa.')->group(function () {
        Route::get('excel', [BeasiswaController::class, 'excel'])->name('excel');
        Route::get('csv', [BeasiswaController::class, 'csv'])->name('csv');
        Route::get('pdf', [BeasiswaController::class, 'pdf'])->name('pdf');
        Route::get('print', [BeasiswaController::class, 'print'])->name('print');
        Route::get('copy', [BeasiswaController::class, 'copy'])->name('copy');
    });

    Route::prefix('kegiatan-akademik')->name('kegiatan-akademik.')->group(function () {

        Route::resource('jenis-aktivitas', JenisAktivitasController::class)->except(['show', 'destroy']);

        Route::resource('kegiatan', KegiatanController::class)->except(['show', 'destroy']);
        Route::get('kegiatan/filter', [KegiatanController::class, 'filter'])->name('kegiatan.filter');

        Route::resource('setup-mata-uji', SetupMataUjiController::class)->except(['show', 'destroy']);

        Route::resource('kelompok', ProdiKelompokController::class)->except(['show', 'destroy']);

        Route::get('kelompok/filter', [ProdiKelompokController::class, 'filter'])->name('kelompok.filter');
        Route::get('kelompok-list', [ProdiKelompokController::class, 'listKelompok'])->name('kelompok.list');

        Route::resource('presensi', PresensiController::class)->except(['show', 'destroy']);

        Route::post('kelompok/dialokasi-presensi', [ProdiKelompokController::class, 'dialokasiPresensi'])->name('kelompok.dialokasi-presensi');
        Route::post('kelompok/dialokasi-mahasiswa', [ProdiKelompokController::class, 'dialokasiMahasiswa'])->name('kelompok.dialokasi-mahasiswa');

        Route::get('penilaian', function () {
            $tahun_id = getTahunAkademik();
            $kampus_id = getKampus();

            return Inertia::render('prodi/kegiatan-akademik/penilaian/index', [
                'tahun_id' => $tahun_id,
                'kampus_id' => $kampus_id,
            ]);
        })->name('penilaian.index');
        Route::resource('sertifikat', ProdiSertifikatController::class)->except(['show', 'destroy']);
    });

    Route::prefix('mahasiswa-pindahan')->name('mahasiswa-pindahan.')->group(function () {
        Route::get('/', function () {
            return Inertia::render('prodi/mahasiswa-pindahan/index');
        })->name('prodi.mahasiswa-pindahan.index');
        Route::get('nilai-transfer/{id}', function () {
            return Inertia::render('prodi/mahasiswa-pindahan/nilai-transfer/index');
        })->name('prodi.mahasiswa-pindahan.nilai-transfer.index');
    });

    Route::get('dosen-penasehat', function () {
        return Inertia::render('prodi/dosen-penasehat/index');
    })->name('prodi.dosen-penasehat.index');

    Route::prefix('aktivitas-mahasiswa')->name('aktivitas-mahasiswa.')->group(function () {
        Route::get('/', function () {
            return Inertia::render('prodi/aktivitas-mahasiswa/aktivitas/index');
        })->name('index');
        Route::get('peserta', function () {
            return Inertia::render('prodi/aktivitas-mahasiswa/peserta/index');
        })->name('peserta.index');
        Route::get('pembimbing', function () {
            return Inertia::render('prodi/aktivitas-mahasiswa/pembimbing/index');
        })->name('pembimbing.index');
        Route::get('penguji', function () {
            return Inertia::render('prodi/aktivitas-mahasiswa/penguji/index');
        })->name('penguji.index');
        Route::get('konversi-aktivitas', function () {
            return Inertia::render('prodi/aktivitas-mahasiswa/konversi-aktivitas/index');
        })->name('konversi-aktivitas.index');
    });

    Route::resource('jadwal-kuliah', JadwalKuliahController::class)->except(['show', 'destryo']);

    Route::prefix('penjadwalan')->name('penjadwalan.')->group(function () {
        Route::resource('uts', UtsController::class)->except(['show', 'destroy']);
        Route::resource('uas', UasController::class)->except(['show', 'destroy']);
    });
    Route::prefix('cetak-kartu')->name('cetak-kartu.')->group(function () {
        Route::resource('uts', CetakUtsController::class)->except(['show', 'destroy']);
        Route::resource('uas', CetakUasController::class)->except(['show', 'destroy']);
        Route::get('excel', [CetakUtsController::class, 'excel'])->name('excel');
        Route::get('csv', [CetakUtsController::class, 'csv'])->name('csv');
        Route::get('pdf', [CetakUtsController::class, 'pdf'])->name('pdf');
        Route::get('print', [CetakUtsController::class, 'print'])->name('print');
        Route::get('copy', [CetakUtsController::class, 'copy'])->name('copy');
    });
    Route::resource('krs-mahasiswa', KrsMahasiswaController::class)->except(['show', 'destroy']);
    Route::resource('presensi-mengajar-dosen', PresensiMengajarDosenController::class)->except(['destroy']);
    Route::put('presensi-mengajar-dosen/{id}/update-qrcode', [PresensiMengajarDosenController::class, 'updateQrCode'])->name('presensi-mengajar-dosen.update-qrcode');
    Route::put('presensi-mengajar-dosen/{id}/remove-qrcode', [PresensiMengajarDosenController::class, 'removeQrCode'])->name('presensi-mengajar-dosen.remove-qrcode');
    Route::get('presensi-mengajar-dosen/{id}/edit/daftar-hadir/{id_daftar_hadir}', [PresensiMengajarDosenController::class, 'daftarHadir'])->name('presensi-mengajar-dosen.edit.daftar-hadir');
    Route::post('presensi-mengajar-dosen/{id}/edit/daftar-hadir/{id_daftar_hadir}', [PresensiMengajarDosenController::class, 'updateDaftarHadir'])->name('presensi-mengajar-dosen.edit.daftar-hadir.update');
    Route::post('presensi-mengajar-dosen/{id}/edit/daftar-hadir/{id_daftar_hadir}/bulk-update', [PresensiMengajarDosenController::class, 'bulkUpdateDaftarHadir'])->name('presensi-mengajar-dosen.edit.daftar-hadir.bulk-update');
    Route::resource('kuliah-pengenalan-lapangan', KuliahPengenalanLapanganController::class)->except(['show', 'destroy']);
    Route::resource('remedial', RemedialController::class)->except(['show', 'destroy']);

    Route::get('remedial/kehadiran/{remedialId}/{id}', [RemedialController::class, 'kehadiran'])->name('remedial.kehadiran');
    Route::get('remedial/nilai/{id}', [RemedialController::class, 'nilai'])->name('remedial.nilai');
    Route::post('remedial/nilai/{id}', [RemedialController::class, 'storeNilai'])->name('remedial.nilai.store');

    Route::resource('penilaian', PenilaianController::class)->except(['show', 'update', 'destroy']);
    Route::put('penilaian/{id}/update-bobot', [PenilaianController::class, 'updateBobotPenilaian'])->name('penilaian.update-bobot');
    Route::put('penilaian/{id}/update-krs', [PenilaianController::class, 'updateKrs'])->name('penilaian.update-krs');
    Route::get('grade-nilai', [PenilaianController::class, 'getGradeNilai'])->name('penilaian.grade-nilai');
});
