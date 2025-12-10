<?php

use App\Http\Controllers\Dosen\JadwalMengajarController;
use App\Http\Controllers\Dosen\PenilaianController;
use App\Http\Controllers\Dosen\PresensiKegiatanMengajarController;
use Illuminate\Support\Facades\Route;

Route::prefix('dosen')->name('dosen.')->group(function () {
    Route::resource('jadwal-mengajar', JadwalMengajarController::class)->except(['destroy', 'show']);
    Route::resource('presensi-kegiatan-mengajar', PresensiKegiatanMengajarController::class)->except(['destroy', 'show']);
    Route::get('presensi-kegiatan-mengajar/daftar-hadir/{id}/{id_daftar_hadir}', [PresensiKegiatanMengajarController::class, 'daftarHadir'])->name('presensi-kegiatan-mengajar.daftar-hadir');
    Route::get('penilaian', [PenilaianController::class, 'index'])->name('penilaian.index');
    Route::get('penilaian/{id}', [PenilaianController::class, 'edit'])->name('penilaian.edit');
});
