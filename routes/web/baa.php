<?php

use App\Http\Controllers\Baa\AlumniController;
use App\Http\Controllers\Baa\HitungIpkController;
use App\Http\Controllers\Baa\IjazahTranskripController;
use App\Http\Controllers\Baa\KartuTandaMahasiswaController;
use App\Http\Controllers\Baa\KelasController;
use App\Http\Controllers\Baa\MahasiswaBaruController;
use App\Http\Controllers\Baa\PindahInternalController;
use App\Http\Controllers\Baa\StatusKeluarController;
use App\Http\Controllers\Baa\StatusSemesterController;
use App\Http\Controllers\Baa\Wisuda\SetupPrasyaratController;
use App\Http\Controllers\Baa\Wisuda\SetupWisudaController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::prefix('baa')->name('baa.')->group(function () {
    Route::resource('mahasiswa-baru', MahasiswaBaruController::class)->except(['show', 'create', 'destroy']);
    Route::get('mahasiswa-baru/export', [MahasiswaBaruController::class, 'export'])->name('mahasiswa-baru.export');
    Route::get('pembagian-kelas', [KelasController::class, 'pembagianKelas'])->name('pembagian-kelas.index');
    Route::post('pembagian-kelas/alokasi', [KelasController::class, 'kelasNull'])->name('pembagian-kelas.alokasi');

    Route::resource('kelas', KelasController::class)->except(['show', 'create', 'edit']);
    Route::get('kelas/filter', [KelasController::class, 'filter'])->name('kelas.filter');

    Route::get('ijazah-transkrip', [IjazahTranskripController::class, 'index'])->name('ijazah-transkrip.index');
    Route::get('ijazah-transkrip/print/{mahasiswa}', [IjazahTranskripController::class, 'printIjazah'])->name('ijazah-transkrip.print');
    Route::get('pindah-internal', [PindahInternalController::class, 'index'])->name('pindah-internal.index');
    Route::get('pindah-internal/prodi/{nim}', [PindahInternalController::class, 'prodi'])->name('pindah-internal.prodi');
    Route::get('pindah-internal/program/{nim}', [PindahInternalController::class, 'program'])->name('pindah-internal.program');
    Route::post('pindah-internal/program/{nim}', [PindahInternalController::class, 'programProccess'])->name('pindah-internal.program.process');
    Route::get('pindah-internal/kelompok/{nim}', [PindahInternalController::class, 'kelompok'])->name('pindah-internal.kelompok');

    Route::post(
        'pindah-internal/kelompok/{nim}',
        [PindahInternalController::class, 'kelompokProccess']
    )->name('pindah-internal.kelompok.process');
    Route::get('pindah-internal/kampus/{nim}', [PindahInternalController::class, 'kampus'])->name('pindah-internal.kampus');

    Route::get('hitung-ipk', [HitungIpkController::class, 'index'])->name('hitung-ipk.index');
    Route::prefix('kartu-tanda-mahasiswa')->name('kartu-tanda-mahasiswa.')->group(function () {
        Route::get('/', [KartuTandaMahasiswaController::class, 'index'])->name('index');
        Route::post('update-or-create-card', [KartuTandaMahasiswaController::class, 'updateOrCreateCard'])->name('update-or-create-card');
    });

    // Status Keluar Routes
    Route::resource('status-keluar', StatusKeluarController::class)->except(['show', 'delete']);

    Route::get('status-semester', [StatusSemesterController::class, 'index'])->name('status-semester.index');
    Route::post('status-semester/save-all', [StatusSemesterController::class, 'saveAll'])->name('status-semester.save-all');
    Route::get('status-semester/rekap', [StatusSemesterController::class, 'rekap'])->name('status-semester.rekap');

    Route::prefix('wisuda')->name('wisuda.')->group(function () {
        // Resourceful routes for setup-wisuda (index, create, store, edit, update, destroy)
        Route::resource('setup-wisuda', SetupWisudaController::class)->except(['show']);

        Route::get('setup-prasyarat', [SetupPrasyaratController::class, 'index'])->name('setup-prasyarat.index');
        Route::get('daftar-wisudawan', function () {
            return Inertia::render('baa/wisuda/daftar-wisudawan/index');
        })->name('daftar-wisudawan.index');
    });

    Route::get('alumni', [AlumniController::class, 'index'])->name('alumni.index');
});
