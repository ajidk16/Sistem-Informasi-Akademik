<?php

use App\Http\Controllers\Tu\AssetController;
use App\Http\Controllers\Tu\Surat\AjukanController;
use App\Http\Controllers\Tu\Surat\FormatController;
use App\Http\Controllers\Tu\Surat\KlasifikasiController;
use App\Http\Controllers\Tu\Surat\VerifikasiController;
use Illuminate\Support\Facades\Route;

Route::prefix('tu')->name('tu.')->group(function () {
    Route::resource('asset',AssetController::class)->except('show');
    Route::prefix('surat')->name('surat.')->group(function () {
        Route::resource('klasifikasi', KlasifikasiController::class)->except(['delete', 'show']);
        Route::resource('ajukan', AjukanController::class)->except(['delete', 'show']);
        Route::resource('format', FormatController::class)->except(['delete', 'show']);
        Route::resource('verifikasi', VerifikasiController::class)->except(['delete', 'show']);
    });
});
