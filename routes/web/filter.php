<?php

use App\Http\Controllers\API\CariController;
use Illuminate\Support\Facades\Route;


Route::prefix('filter')->group(function () {
    Route::get('sekolah', [CariController::class, 'cariSekolah'])->name('filter.sekolah');
    Route::get('status-awal', [CariController::class, 'statusAwal'])->name('filter.status-awal');
    Route::get('biaya-studi', [CariController::class, 'biayaStudi'])->name('filter.biaya-studi');
    Route::get('jenis-biaya', [CariController::class, 'jenisBiaya'])->name('filter.jenis-biaya');
    Route::get('jalur-masuk', [CariController::class, 'jalurMasuk'])->name('filter.jalur-masuk');
    Route::get('pendidikan-terakhir', [CariController::class, 'pendidikanTerakhir'])->name('filter.pendidikan-terakhir');
    Route::get('kelompok', [CariController::class, 'kelompok'])->name('filter.kelompok');
    Route::get('program', [CariController::class, 'program'])->name('filter.program');
    Route::get('prodi', [CariController::class, 'prodi'])->name('filter.prodi');
    Route::get('kampus', [CariController::class, 'kampus'])->name('filter.kampus');
    Route::get('jurusan-sekolah', [CariController::class, 'jurusanSekolah'])->name('filter.jurusan-sekolah');
    Route::get('tempat-tinggal', [CariController::class, 'tempatTinggal'])->name('filter.tempat-tinggal');
    Route::get('transportasi', [CariController::class, 'transportasi'])->name('filter.transportasi');
    Route::get('agama', [CariController::class, 'agama'])->name('filter.agama');
    Route::get('negara', [CariController::class, 'negara'])->name('filter.negara');
    Route::get('provinsi', [CariController::class, 'provinsi'])->name('filter.provinsi');
    Route::get('kabupaten', [CariController::class, 'kabupaten'])->name('filter.kabupaten');
    Route::get('kecamatan', [CariController::class, 'kecamatan'])->name('filter.kecamatan');
    Route::get('kelurahan', [CariController::class, 'kelurahan'])->name('filter.kelurahan');
    Route::get('ukuran-baju', [CariController::class, 'ukuranBaju'])->name('filter.ukuran-baju');
    Route::get('status-sipil', [CariController::class, 'statusSipil'])->name('filter.status-sipil');
    Route::get('pekerjaan', [CariController::class, 'pekerjaan'])->name('filter.pekerjaan');
    Route::get('penghasilan', [CariController::class, 'penghasilan'])->name('filter.penghasilan');
    Route::get('status-mahasiswa', [CariController::class, 'statusMahasiswa'])->name('filter.status-mahasiswa');
    Route::get('fakultas', [CariController::class, 'fakultas'])->name('filter.fakultas');
    Route::get('mahasiswa', [CariController::class, 'mahasiswa'])->name('filter.mahasiswa');
    Route::get('tahun', [CariController::class, 'tahunAkademik'])->name('filter.tahun');
    Route::get('filter-tahun', [CariController::class, 'filterTahun'])->name('filter.filter-tahun');
    Route::get('kegiatan', [CariController::class, 'kegiatan'])->name('filter.kegiatan');


});
