<?php

use App\Http\Controllers\DBPTA\Manajemen\KategoriController;
use App\Http\Controllers\DBPTA\Manajemen\KegiatanController;
use App\Http\Controllers\DBPTA\Manajemen\MahasiswaController;
use App\Http\Controllers\DBPTA\Manajemen\PengajuanJudulController;
use App\Http\Controllers\DBPTA\Manajemen\PenugasanController;
use App\Http\Controllers\DBPTA\Manajemen\StatistikDosenController;
use App\Http\Controllers\DBPTA\Manajemen\StatistikNilaiController;
use App\Http\Controllers\DBPTA\Manajemen\SyaratController;
use App\Http\Controllers\DBPTA\ProposalController;
use Illuminate\Support\Facades\Route;

Route::prefix('dbpta')->name('dbpta.')->group(function () {
    Route::resource('manajemen', KegiatanController::class)->except(['destroy', 'show']);
    Route::prefix('manajemen')->name('manajemen.')->group(function () {
        Route::resource('syarat', SyaratController::class)->except(['destroy', 'show']);
        Route::resource('kategori', KategoriController::class)->except(['destroy', 'show']);
        Route::resource('statistik-dosen', StatistikDosenController::class)->except(['destroy', 'show']);
        Route::resource('statistik-nilai', StatistikNilaiController::class)->except(['destroy', 'show']);
        Route::resource('penugasan', PenugasanController::class)->except(['destroy', 'show']);
        Route::resource('pengajuan-judul', PengajuanJudulController::class)->except(['destroy', 'show']);
        Route::resource('mahasiswa', MahasiswaController::class)->except(['destroy', 'show']);
    });
    Route::resource('proposal', ProposalController::class)->except(['destroy', 'show']);
});
