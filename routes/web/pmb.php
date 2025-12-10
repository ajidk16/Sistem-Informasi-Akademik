<?php

use App\Http\Controllers\API\PMB\DashboardController;
use App\Http\Controllers\Pmb\FormulirPmbController;
use App\Http\Controllers\Pmb\PembayaranFormulirController;
use Illuminate\Support\Facades\Route;

Route::prefix('pmb')->name('pmb.')->group(function () {
    Route::resource('pembayaran-formulir', PembayaranFormulirController::class)->except('delete', 'create', 'update');
    Route::post('pembayaran-formulir/{id}', [PembayaranFormulirController::class, 'update'])->name('pembayaran-formulir.update');
    // Route::resource('formulir-pmb', FormulirPmbController::class)->except('delete', 'edit', 'create');
    Route::prefix('formulir-pmb')->name('formulir-pmb.')->group(function () {
        Route::get('/', [FormulirPmbController::class, 'index'])->name('index');

        Route::get('/{id}/data-pendaftar', [FormulirPmbController::class, 'dataPendaftar'])->name('data-pendaftar');
        Route::post('/{id}/data-pendaftar', [DashboardController::class, 'storePendaftar'])->name('data-pendaftar.store');

        Route::get('/{id}/peminatan-prodi', [FormulirPmbController::class, 'peminatanProdi'])->name('peminatan-prodi');
        Route::post('/{id}/peminatan-prodi', [DashboardController::class, 'storePeminatanProdi'])->name('peminatan-prodi.store');

        Route::get('/{id}/data-pendidikan', [FormulirPmbController::class, 'dataPendidikan'])->name('data-pendidikan');
        Route::post('/{id}/data-pendidikan', [DashboardController::class, 'storePendidikan'])->name('data-pendidikan.store');

        Route::get('/{id}/data-kependudukan', [FormulirPmbController::class, 'dataKependudukan'])->name('data-kependudukan');
        Route::post('/{id}/data-kependudukan', [DashboardController::class, 'storeBiodata'])->name('data-kependudukan.store');

        Route::get('/{id}/data-menetap', [FormulirPmbController::class, 'dataMenetap'])->name('data-menetap');
        Route::post('/{id}/data-menetap', [DashboardController::class, 'storeMenetap'])->name('data-menetap.store');

        Route::get('/{id}/data-kontak', [FormulirPmbController::class, 'dataKontak'])->name('data-kontak');
        

        Route::get('/{id}/data-orang-tua', [FormulirPmbController::class, 'dataOrangTua'])->name('data-orang-tua');
        Route::post('/{id}/data-orang-tua', [DashboardController::class, 'storeOrangTua'])->name('data-orang-tua.store');

        Route::get('/{id}/data-pekerjaan', [FormulirPmbController::class, 'dataPekerjaan'])->name('data-pekerjaan');
        Route::post('/{id}/data-pekerjaan', [DashboardController::class, 'storePekerjaan'])->name('data-pekerjaan.store');
    });
});
