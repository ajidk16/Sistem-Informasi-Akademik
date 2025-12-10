<?php

use App\Http\Controllers\API\CariController;
use App\Http\Controllers\API\KampusController;
use App\Http\Controllers\API\MahasiswaController;
use App\Http\Controllers\API\PMB\DashboardController;
use App\Http\Controllers\API\PMB\LandingPageController;
use App\Http\Controllers\API\PMB\LoginController;
use App\Http\Controllers\API\Feeder\GetDataController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');
Route::post('rfid',[MahasiswaController::class,'rfid']);
Route::post('/process/start', [GetDataController::class, 'start']);
Route::get('/process/progress/{taskId}', [GetDataController::class, 'progress']);
Route::prefix('v1')->group(function () {
    Route::get('server-stats',[KampusController::class,'snapshot']);
    Route::prefix('landing-page')->group(function () {
        Route::get('/jenjang', [LandingPageController::class, 'jenjang']);
        Route::get('/prodi', [LandingPageController::class, 'program_studi']);
        Route::get('/agama', [LandingPageController::class, 'agama']);
        Route::get('/status-sipil', [LandingPageController::class, 'statusSipil']);
        Route::get('/size', [LandingPageController::class, 'ukuranBaju']);
        Route::get('/prodi-detail', [LandingPageController::class, 'prodiDetail']);
        Route::get('/program', [LandingPageController::class, 'sistem_kuliah']);
        Route::get('/jalur-masuk', [LandingPageController::class, 'jalurMasuk']);
        Route::get('/kelompok', [LandingPageController::class, 'kelompok']);
        Route::get('/sumber-informasi', [LandingPageController::class, 'sumberInformasi']);
        Route::get('/sumber-biaya-studi', [LandingPageController::class, 'sumberBiayaStudi']);
        Route::get('/jenis-pembiayaan', [LandingPageController::class, 'jenisPembiayaan']);
        Route::get('/universitas', [LandingPageController::class, 'universitas']);
        Route::get('/kelas', [LandingPageController::class, 'kelas']);
        Route::get('/setup-pmb', [LandingPageController::class, 'setup_pmb_formulir']);
        Route::get('/setup-prsyarat', [LandingPageController::class, 'prasyarat']);
        Route::get('/negara', [LandingPageController::class, 'negara']);
        Route::post('/negara', [LandingPageController::class, 'negaraStore']);
        Route::get('/sekolah', [LandingPageController::class, 'sekolah']);
        Route::get('/jenis-sekolah', [LandingPageController::class, 'sekolahJenis']);
        Route::get('/jurusan-sekolah', [LandingPageController::class, 'sekolahJurusan']);
        Route::get('/status-awal', [LandingPageController::class, 'statusAwal']);
        Route::get('/kampus', [LandingPageController::class, 'kampus']);
        Route::get('/rekening', [LandingPageController::class, 'rekeningKampus']);
        Route::post('/trx-formulir-pmb', [LandingPageController::class, 'StoreTrxFormulir']);
        Route::get('/check-nik', [LandingPageController::class, 'checkNik']);
        Route::get('/provinsi', [LandingPageController::class, 'provinsi']);
        Route::get('/kota', [LandingPageController::class, 'kabupaten']);
        Route::get('/kecamatan', [LandingPageController::class, 'kecamatan']);
        Route::get('/kelurahan', [LandingPageController::class, 'kelurahan']);
        Route::post('/login', [LoginController::class, 'index']);
    });
    Route::prefix('pmb')->middleware('auth:sanctum')->group(function () {
        Route::get('pendaftar', [DashboardController::class, 'getPendaftar']);
        Route::post('pendaftar', [DashboardController::class, 'storePendaftar']);

        Route::get('peminatan-prodi', [DashboardController::class, 'getPeminatanProdi']);
        Route::post('peminatan-prodi', [DashboardController::class, 'storePeminatanProdi']);

        Route::get('pendidikan', [DashboardController::class, 'getPendidikan']);
        Route::post('pendidikan', [DashboardController::class, 'storePendidikan']);
        Route::get('asal-pt', [DashboardController::class, 'getAsalPT']);
        Route::post('asal-pt', [DashboardController::class, 'storeAsalPT']);
        Route::get('biodata', [DashboardController::class, 'getBiodata']);
        Route::post('biodata', [DashboardController::class, 'storeBiodata']);
        Route::get('menetap', [DashboardController::class, 'getMenetap']);
        Route::post('menetap', [DashboardController::class, 'storeMenetap']);
        Route::get('pendukung', [DashboardController::class, 'getLain']);
        Route::post('pendukung', [DashboardController::class, 'storeLain']);
        Route::get('orang-tua', [DashboardController::class, 'getOrangTua']);
        Route::post('orang-tua', [DashboardController::class, 'storeOrangTua']);
        Route::get('pekerjaan', [DashboardController::class, 'getPekerjaan']);
        Route::post('pekerjaan', [DashboardController::class, 'storePekerjaan']);






        Route::post('verifikasi-email/{id}', [DashboardController::class, 'verifikasiEmail']);
        Route::post('send-verifikasi-email/{id}', [DashboardController::class, 'sendVerifikasiEmail']);

        Route::get('biodata', [DashboardController::class, 'getBiodata']);


        Route::post('biodata', [DashboardController::class, 'storeBiodata']);
        Route::get('file', [DashboardController::class, 'getBerkas']);
        Route::post('file', [DashboardController::class, 'storeBerkas']);
        Route::post('bukti-pembayaran', [DashboardController::class, 'storeBuktiPembayaran']);
        Route::get('wawancara', [DashboardController::class, 'wawancara']);
        Route::get('seleksi', [DashboardController::class, 'seleksi']);
        Route::get('user', [DashboardController::class, 'user']);

        Route::get('payment', [DashboardController::class, 'getPayment']);
        Route::get('riwayat-pekerjaan', [DashboardController::class, 'getRiwayatPekerjaan']);
        Route::post('riwayat-pekerjaan', [DashboardController::class, 'storeRiwayatPekerjaan']);
    });

    // Master Data Routes
    Route::prefix('master-data')->group(function () {
        Route::get('kampus', [KampusController::class, 'index']);
        Route::get('kampus/search', [KampusController::class, 'search']);
        Route::get('mahasiswa/search', [MahasiswaController::class, 'search']);
        Route::get('mahasiswa/{id}', [MahasiswaController::class, 'show']);
    });

    // search combobox
    Route::prefix('cari')->group(function () {
        Route::get('sekolah', [CariController::class, 'cariSekolah']);
        Route::get('status-awal', [CariController::class, 'statusAwal']);
    });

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
    });
});
