<?php

use App\Http\Controllers\KaPmb\PenentuanKelulusanController;
use App\Http\Controllers\KaPmb\SetupPmb\FormulirPmbController;
use App\Http\Controllers\KaPmb\SetupPmb\MSetupPmbPrasyaratController;
use App\Http\Controllers\KaPmb\SetupPmb\SetupDaftarPresenterController;
use App\Http\Controllers\KaPmb\SetupPmb\SetupPmbGelombangController;
use App\Http\Controllers\KaPmb\SetupPmb\SetupPmbGradeController;
use App\Http\Controllers\KaPmb\SetupPmb\SetupPmbStatusAwalController;
use App\Http\Controllers\KaPmb\SetupPmb\SetupPmbSumberInformasiController;
use Illuminate\Support\Facades\Route;

Route::prefix('kapmb')->name('kapmb.')->group(function () {
    Route::prefix('setup-pmb')->name('setup-pmb.')->group(function () {
        Route::prefix('gelombang')->name('gelombang.')->group(function () {
            Route::get('/', [SetupPmbGelombangController::class, 'index'])->name('index');
            Route::post('/', [SetupPmbGelombangController::class, 'store'])->name('store');
            Route::put('{gelombang}', [SetupPmbGelombangController::class, 'update'])->name('update');
            Route::delete('{gelombang}', [SetupPmbGelombangController::class, 'destroy'])->name('destroy');
            Route::get('create', [SetupPmbGelombangController::class, 'create'])->name('create');
            Route::get('{gelombang}/edit', [SetupPmbGelombangController::class, 'edit'])->name('edit');
            Route::get('export', [SetupPmbGelombangController::class, 'export'])->name('export');
            Route::get('csv', [SetupPmbGelombangController::class, 'csv'])->name('csv');
            Route::get('pdf', [SetupPmbGelombangController::class, 'pdf'])->name('pdf');
            Route::get('print', [SetupPmbGelombangController::class, 'print'])->name('print');
            Route::get('copy', [SetupPmbGelombangController::class, 'copy'])->name('copy');
        });

        Route::prefix('daftar-presenter')->name('daftar-presenter.')->group(function () {
            Route::get('/', [SetupDaftarPresenterController::class, 'index'])->name('index');
            Route::post('/', [SetupDaftarPresenterController::class, 'store'])->name('store');
            Route::put('{daftarPresenter}', [SetupDaftarPresenterController::class, 'update'])->name('update');
            Route::get('excel', [SetupDaftarPresenterController::class, 'excel'])->name('excel');
            Route::get('csv', [SetupDaftarPresenterController::class, 'csv'])->name('csv');
            Route::get('pdf', [SetupDaftarPresenterController::class, 'pdf'])->name('pdf');
            Route::get('print', [SetupDaftarPresenterController::class, 'print'])->name('print');
            Route::get('copy', [SetupDaftarPresenterController::class, 'copy'])->name('copy');
        });


        Route::prefix('sumber-informasi')->name('sumber-informasi.')->group(function () {
            Route::get('/', [SetupPmbSumberInformasiController::class, 'index'])->name('index');
            Route::post('/', [SetupPmbSumberInformasiController::class, 'store'])->name('store');
            Route::put('{sumberInformasi}', [SetupPmbSumberInformasiController::class, 'update'])->name('update');

            Route::get('excel', [SetupPmbSumberInformasiController::class, 'excel'])->name('excel');
            Route::get('csv', [SetupPmbSumberInformasiController::class, 'csv'])->name('csv');
            Route::get('pdf', [SetupPmbSumberInformasiController::class, 'pdf'])->name('pdf');
            Route::get('print', [SetupPmbSumberInformasiController::class, 'print'])->name('print');
            Route::get('copy', [SetupPmbSumberInformasiController::class, 'copy'])->name('copy');
        });

        Route::prefix('prasyarat-formulir')->name('prasyarat-formulir.')->group(function () {
            Route::get('/', [MSetupPmbPrasyaratController::class, 'index'])->name('index');
            Route::post('/', [MSetupPmbPrasyaratController::class, 'store'])->name('store');
            Route::put('{prasyaratFormulir}', [MSetupPmbPrasyaratController::class, 'update'])->name('update');
            Route::get('excel', [MSetupPmbPrasyaratController::class, 'excel'])->name('excel');
            Route::get('csv', [MSetupPmbPrasyaratController::class, 'csv'])->name('csv');
            Route::get('pdf', [MSetupPmbPrasyaratController::class, 'pdf'])->name('pdf');
            Route::get('print', [MSetupPmbPrasyaratController::class, 'print'])->name('print');
            Route::get('copy', [MSetupPmbPrasyaratController::class, 'copy'])->name('copy');
        });

        // Route::resource('formulir-pmb', FormulirPmbController::class)->except('delete');
        Route::prefix('formulir-pmb')->name('formulir-pmb.')->group(function () {
            Route::get('/', [FormulirPmbController::class, 'index'])->name('index');
            Route::post('/', [FormulirPmbController::class, 'store'])->name('store');
            Route::put('{formulirPmb}', [FormulirPmbController::class, 'update'])->name('update');
            Route::get('excel', [FormulirPmbController::class, 'excel'])->name('excel');
            Route::get('csv', [FormulirPmbController::class, 'csv'])->name('csv');
            Route::get('pdf', [FormulirPmbController::class, 'pdf'])->name('pdf');
            Route::get('print', [FormulirPmbController::class, 'print'])->name('print');
            Route::get('copy', [FormulirPmbController::class, 'copy'])->name('copy');
        });
        Route::resource('komponen-usm', SetupDaftarPresenterController::class)->except('delete');
        Route::resource('prodi-usm', SetupDaftarPresenterController::class)->except('delete');
        Route::resource('prodi-wawancara', SetupDaftarPresenterController::class)->except('delete');
        // Route::resource('status-awal', SetupPmbStatusAwalController::class)->except('delete');
        Route::prefix('status-awal')->name('status-awal.')->group(function () {
            Route::get('/', [SetupPmbStatusAwalController::class, 'index'])->name('index');
            Route::post('/', [SetupPmbStatusAwalController::class, 'store'])->name('store');
            Route::put('{statusAwal}', [SetupPmbStatusAwalController::class, 'update'])->name('update');
            Route::get('excel', [SetupPmbStatusAwalController::class, 'excel'])->name('excel');
            Route::get('csv', [SetupPmbStatusAwalController::class, 'csv'])->name('csv');
            Route::get('pdf', [SetupPmbStatusAwalController::class, 'pdf'])->name('pdf');
            Route::get('print', [SetupPmbStatusAwalController::class, 'print'])->name('print');
            Route::get('copy', [SetupPmbStatusAwalController::class, 'copy'])->name('copy');
        });
        // Route::resource('grades', SetupPmbGradeController::class)->except('delete');
        Route::prefix('grades')->name('grades.')->group(function () {
            Route::get('/', [SetupPmbGradeController::class, 'index'])->name('index');
            Route::post('/', [SetupPmbGradeController::class, 'store'])->name('store');
            Route::put('{grade}', [SetupPmbGradeController::class, 'update'])->name('update');
            Route::get('excel', [SetupPmbGradeController::class, 'excel'])->name('excel');
            Route::get('csv', [SetupPmbGradeController::class, 'csv'])->name('csv');
            Route::get('pdf', [SetupPmbGradeController::class, 'pdf'])->name('pdf');
            Route::get('print', [SetupPmbGradeController::class, 'print'])->name('print');
            Route::get('copy', [SetupPmbGradeController::class, 'copy'])->name('copy');
        });
    });
    Route::resource('penentuan-kelulusan', PenentuanKelulusanController::class);
});
