<?php

use App\Http\Controllers\Bauk\HerRegPembayaranController;
use App\Http\Controllers\Bauk\LaporanKeuanganController;
use Illuminate\Support\Facades\Route;

Route::prefix('bauk')->name('bauk.')->group(function () {
    Route::resource('her-reg-pembayaran', HerRegPembayaranController::class)->except(['destroy', 'show']);
    Route::get('her-reg-pembayaran/tambah-pembayaran', [HerRegPembayaranController::class, 'tambahPembayaran'])->name('her-reg-pembayaran.tambah-pembayaran');
    Route::post('her-reg-pembayaran/update-pembayaran', [HerRegPembayaranController::class, 'updatePembayaran'])->name('her-reg-pembayaran.update-pembayaran');
    Route::resource('laporan-keuangan', LaporanKeuanganController::class)->except(['destroy']);
});
