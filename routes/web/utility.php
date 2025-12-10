<?php

use App\Http\Controllers\Utility\Feeder\ConfigController;
use App\Http\Controllers\Utility\Feeder\ReferensiController;
use App\Http\Controllers\Utility\Feeder\ProdiController;
use App\Http\Controllers\Utility\Feeder\KurikulumController;
use App\Http\Controllers\Utility\Feeder\MahasiswaController;
use App\Http\Controllers\Utility\Feeder\NilaiTransferController;
use App\Http\Controllers\Utility\Feeder\KelasKrsController;
use App\Http\Controllers\Utility\Feeder\NilaiController;
use App\Http\Controllers\Utility\Feeder\TranskripController;
use App\Http\Controllers\Utility\Feeder\AktifitasKuliahController;
use App\Http\Controllers\Utility\Feeder\AktifitasMahasiswaController;
use App\Http\Controllers\Utility\Feeder\LulusDropOutController;











use Illuminate\Support\Facades\Route;

Route::prefix('utility')->name('utility.')->group(function () {
    Route::prefix('feeder')->name('feeder.')->group(function () {
        Route::resource('config', ConfigController::class)->except(['delete', 'show']);
        Route::resource('referensi', ReferensiController::class)->except(['delete', 'show']);
        Route::resource('prodi', ProdiController::class)->except(['delete', 'show']);
        Route::resource('kurikulum', KurikulumController::class)->except(['delete', 'show']);
        Route::resource('mahasiswa', MahasiswaController::class)->except(['delete', 'show']);
        Route::resource('nilai-transfer', NilaiTransferController::class)->except(['delete', 'show']);
        Route::resource('kelas-krs', KelasKrsController::class)->except(['delete', 'show']);
        Route::resource('nilai', NilaiController::class)->except(['delete', 'show']);
        Route::resource('transkrip', TranskripController::class)->except(['delete', 'show']);
        Route::resource('aktifitas-kuliah', AktifitasKuliahController::class)->except(['delete', 'show']);
        Route::resource('aktifitas-mahasiswa', AktifitasMahasiswaController::class)->except(['delete', 'show']);
        Route::resource('lulus-dropout', LulusDropOutController::class)->except(['delete', 'show']);










    });
});
