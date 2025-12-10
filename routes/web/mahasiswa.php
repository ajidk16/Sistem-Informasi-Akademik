<?php

use App\Http\Controllers\Mahasiswa\KonfirmasiPembayaranController;
use App\Http\Controllers\Mahasiswa\KrsController;
use App\Http\Controllers\Mahasiswa\NilaiSemesterController;
use App\Http\Controllers\Mahasiswa\PembayaranOnlineController;
use App\Http\Controllers\Mahasiswa\PresensiMahasiswaController;
use App\Http\Controllers\Mahasiswa\TugasAkhirController;
use App\Http\Controllers\Mahasiswa\UbahPasswordController;
use Illuminate\Support\Facades\Route;

Route::prefix('mahasiswa')->name('mahasiswa.')->group(function () {
    Route::resource('ubah-password', UbahPasswordController::class)->except(['destroy']);
    Route::resource('konfirmasi-pembayaran', KonfirmasiPembayaranController::class)->except(['destroy']);
    Route::resource('pembayaran-online', PembayaranOnlineController::class)->except(['destroy', 'show']);
    Route::get('pembayaran-online/buat-tagihan/{id}', [PembayaranOnlineController::class, 'buatTagihan'])->name('pembayaran-online.buat-tagihan');
    Route::post('pembayaran-online/upload-bukti', [PembayaranOnlineController::class, 'uploadBuktiPembayaran'])->name('pembayaran-online.upload-bukti');
    Route::resource('kartu-rencana-studi', KrsController::class)->except(['destroy', 'show']);
    Route::resource('presensi-mahasiswa', PresensiMahasiswaController::class)->except(['destroy', 'show']);
    Route::get('presensi-mahasiswa/isi-daftar-hadir/{id}', [PresensiMahasiswaController::class, 'isiDaftarHadir'])->name('presensi-mahasiswa.isi-daftar-hadir');
    Route::post('presensi-mahasiswa/absensi', [PresensiMahasiswaController::class, 'Absensi'])->name('presensi-mahasiswa.absensi');
    Route::resource('nilai-semester', NilaiSemesterController::class)->except(['destroy', 'show']);
    Route::resource('tugas-akhir', TugasAkhirController::class)->except(['destroy', 'show']);
});
