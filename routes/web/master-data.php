<?php

use App\Http\Controllers\MasterData\Biaya\BeasiswaController;
use App\Http\Controllers\MasterData\Biaya\BiayaController;
use App\Http\Controllers\MasterData\Biaya\KomposisiController;
use App\Http\Controllers\MasterData\Biaya\MahasiswaController;
use App\Http\Controllers\MasterData\FakultasController;
use App\Http\Controllers\MasterData\GolonganController;
use App\Http\Controllers\MasterData\Identitas\UniversitasController;
use App\Http\Controllers\MasterData\IpAddressController;
use App\Http\Controllers\MasterData\JenisArsipController;
use App\Http\Controllers\MasterData\KampusController;
use App\Http\Controllers\MasterData\KelompokController;
use App\Http\Controllers\MasterData\MainMahasiswaController;
use App\Http\Controllers\MasterData\MataKuliah\JenisKurikulumController;
use App\Http\Controllers\MasterData\MataKuliah\JenisMKController;
use App\Http\Controllers\MasterData\MataKuliah\KehadiranSKSController;
use App\Http\Controllers\MasterData\MataKuliah\KonsentrasiController;
use App\Http\Controllers\MasterData\MataKuliah\KurikulumController;
use App\Http\Controllers\MasterData\MataKuliah\MasterMKController;
use App\Http\Controllers\MasterData\MataKuliah\MataKuliahController;
use App\Http\Controllers\MasterData\MataKuliah\MaxSKSController;
use App\Http\Controllers\MasterData\MataKuliah\NilaiController;
use App\Http\Controllers\MasterData\MataKuliah\PaketMatakuliahController;
use App\Http\Controllers\MasterData\MataKuliah\PilihanWajibController;
use App\Http\Controllers\MasterData\ProdiController;
use App\Http\Controllers\MasterData\ProgramController;
use App\Http\Controllers\MasterData\Referensi\AgamaController;
use App\Http\Controllers\MasterData\Referensi\BiayaStudiController;
use App\Http\Controllers\MasterData\Referensi\JenisPegawaiController;
use App\Http\Controllers\MasterData\Referensi\JenisSekolahController;
use App\Http\Controllers\MasterData\Referensi\JenjangController;
use App\Http\Controllers\MasterData\Referensi\JurusanSekolahController;
use App\Http\Controllers\MasterData\Referensi\PaymentGatewayController;
use App\Http\Controllers\MasterData\Referensi\PendidikanTerakhirController;
use App\Http\Controllers\MasterData\Referensi\PosisiPegawaiController;
use App\Http\Controllers\MasterData\Referensi\SaatController;
use App\Http\Controllers\MasterData\Referensi\SekolahController;
use App\Http\Controllers\MasterData\Referensi\StatusMahasiswaController;
use App\Http\Controllers\MasterData\Referensi\StatusPegawaiController;
use App\Http\Controllers\MasterData\Referensi\UnitOrganisasiController;
use App\Http\Controllers\MasterData\RekeningController;
use App\Http\Controllers\MasterData\RuangController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::prefix('master-data')->name('master-data.')->group(function () {
    Route::resource('jenis-arsip', JenisArsipController::class);
    Route::resource('ip-address', IpAddressController::class);
    Route::prefix('identitas')->name('identitas.')->group(function () {
        Route::resource('universitas', UniversitasController::class)->except(['show']);
        Route::get('sistem', function () {
            return Inertia::render('master-data/identitas/sistem');
        })->name('sistem');
        Route::get('google-captcha', [UniversitasController::class, 'googleCaptcha'])->name('google-captcha');
        Route::post('google-captcha', [UniversitasController::class, 'googleCaptchaStore'])->name('google-captcha.store');

        Route::get('wa-gateway', [UniversitasController::class, 'waGateway'])->name('wa-gateway');
        Route::post('wa-gateway', [UniversitasController::class, 'waGatewayStore'])->name('wa-gateway.store');

        Route::get('email', function () {
            return Inertia::render('master-data/identitas/email');
        })->name('email');
        Route::get('config', function () {
            return Inertia::render('master-data/identitas/config');
        })->name('config');

        Route::get('payment-gateway', function () {
            return Inertia::render('master-data/identitas/payment-gateway');
        })->name('payment-gateway');
        Route::get('info', function () {
            return Inertia::render('master-data/identitas/info');
        })->name('info');
    });
    Route::resource('rekening', RekeningController::class)->except('show');
    Route::resource('fakultas', FakultasController::class)->except('show');
    Route::prefix('fakultas')->group(function () {
        Route::resource('prodi', ProdiController::class)->except('show');
        Route::get('prodi-filter', [ProdiController::class, 'filter'])->name('prodi.filter');
    });
    Route::resource('kelompok', KelompokController::class)->except('show');
    Route::resource('program', ProgramController::class)->except('show');
    Route::resource('kampus', KampusController::class)->except('show');
    Route::resource('ruang', RuangController::class)->except('show');
    Route::resource('golongan', GolonganController::class)->except('show');
    Route::prefix('biaya-potongan')->name('biaya-potongan.')->group(function () {

        Route::resource('komposisi', KomposisiController::class)->except(['show', 'create', 'edit']);
        Route::resource('biaya', BiayaController::class)->except(['show', 'create', 'edit', 'delete']);
        Route::get('biaya/{jenis_transaksi}', [BiayaController::class, 'biaya'])->name('biaya.biaya');
        Route::resource('mahasiswa', MahasiswaController::class)->except(['create', 'edit']);
        Route::post('mahasiswa-detail', [MahasiswaController::class, 'storeDetail'])
            ->name('mahasiswa-detail.store');
        Route::put('mahasiswa-detail/{id}', [MahasiswaController::class, 'updateDetail'])
            ->name('mahasiswa-detail.update');

        Route::resource('beasiswa', BeasiswaController::class)->except(['show', 'create', 'edit', 'delete']);
    });
    Route::prefix('matakuliah')->name('matakuliah.')->group(function () {
        Route::resource('kurikulum', KurikulumController::class)->except(['show', 'create', 'edit', 'delete']);

        Route::resource('konsentrasi', KonsentrasiController::class)->except(['show', 'create', 'edit', 'delete']);

        Route::resource('jenis-mk', JenisMKController::class)->except(['show', 'create', 'edit']);

        Route::resource('pilihan-wajib', PilihanWajibController::class)->except(['show', 'create', 'edit']);

        Route::resource('jenis-kurikulum', JenisKurikulumController::class)->except(['show', 'create', 'edit']);
        Route::resource('master-mk', MasterMKController::class)->except(['show', 'create', 'edit']);
        Route::resource('mata-kuliah', MataKuliahController::class)->except(['show']);

        Route::resource('nilai', NilaiController::class);
        Route::resource('max-sks', MaxSKSController::class);
        Route::resource('kehadiran-sks', KehadiranSKSController::class);
        Route::resource('paket-matakuliah', PaketMatakuliahController::class);

        Route::get('mata-kuliah-kompetensi', function () {
            return Inertia::render('master-data/matakuliah/mata-kuliah-kompetensi/index');
        })->name('mata-kuliah-kompetensi.index');

        Route::get('mata-kuliah-setara', function () {
            return Inertia::render('master-data/matakuliah/mata-kuliah-setara/index');
        })->name('mata-kuliah-setara.index');

        Route::get('predikat', function () {
            return Inertia::render('master-data/matakuliah/predikat/index');
        })->name('predikat.index');
    });
    Route::prefix('referensi')->name('referensi.')->group(function () {
        Route::resource('jenjang', JenjangController::class)->except(['show', 'create', 'edit']);

        Route::resource('unit-organisasi', UnitOrganisasiController::class)->except(['show', 'create', 'edit']);
        Route::resource('jenis-pegawai', JenisPegawaiController::class)->except(['show', 'create', 'edit']);
        Route::resource('posisi-pegawai', PosisiPegawaiController::class)->except(['show', 'create', 'edit']);
        Route::resource('status-pegawai', StatusPegawaiController::class)->except(['show', 'create', 'edit']);
        Route::resource('status-mahasiswa', StatusMahasiswaController::class)->except(['show', 'create', 'edit']);
        Route::resource('agama', AgamaController::class)->except(['show', 'create', 'edit']);
        Route::resource('payment-gateway', PaymentGatewayController::class)->except(['show', 'create', 'edit']);
        Route::resource('pendidikan-terakhir', PendidikanTerakhirController::class)->except(['show', 'create', 'edit']);
        Route::resource('biaya-studi', BiayaStudiController::class)->except(['show', 'create', 'edit']);
        Route::resource('jenis-sekolah', JenisSekolahController::class)->except(['show', 'create', 'edit']);
        Route::resource('jurusan-sekolah', JurusanSekolahController::class)->except(['show', 'create', 'edit']);
        Route::resource('sekolah', SekolahController::class)->except(['show', 'create', 'edit']);
        Route::resource('saat', SaatController::class)->except(['show', 'create', 'edit']);
    });
    Route::resource('mahasiswa', MainMahasiswaController::class)->except(['show', 'destroy', 'update']);
    Route::prefix('mahasiswa')->name('mahasiswa.')->group(function () {
        Route::get('pribadi/{id}/edit', [MainMahasiswaController::class, 'pribadi'])->name('pribadi');
        Route::post('pribadi/{id}/update', [MainMahasiswaController::class, 'updatePribadi'])->name('pribadi.update');

        Route::get('orang-tua/{id}/edit', [MainMahasiswaController::class, 'orangTua'])->name('orang-tua');
        Route::post('orang-tua/{id}/update', [MainMahasiswaController::class, 'updateOrangTua'])->name('orang-tua.update');

        Route::get('alamat/{id}/edit', [MainMahasiswaController::class, 'alamatMenetap'])->name('alamat');
        Route::post('alamat/{id}/update', [MainMahasiswaController::class, 'updateAlamatMenetap'])->name('alamat.update');

        Route::get('asal-sekolah/{id}/edit', [MainMahasiswaController::class, 'asalSekolah'])->name('asal-sekolah');
        Route::post('asal-sekolah/{id}/update', [MainMahasiswaController::class, 'updateAsalSekolah'])->name('asal-sekolah.update');

        Route::get('asal-perguruan-tinggi/{id}/edit', [MainMahasiswaController::class, 'asalPerguruanTinggi'])->name('asal-perguruan-tinggi');
        Route::get('arsip/{id}/edit', [MainMahasiswaController::class, 'arsip'])->name('arsip');
        Route::get('kegiatan/{id}/edit', [MainMahasiswaController::class, 'kegiatan'])->name('kegiatan');

        Route::get('bank/{id}/edit', [MainMahasiswaController::class, 'bank'])->name('bank');
        Route::post('bank/{id}/update', [MainMahasiswaController::class, 'updateBank'])->name('bank.update');
    });

    Route::prefix('lokasi')->name('lokasi.')->group(function () {
        Route::get('kabupaten/{id}', [MainMahasiswaController::class, 'getKabupaten'])->name('kabupaten');
        Route::get('kecamatan/{id}', [MainMahasiswaController::class, 'getKecamatan'])->name('kecamatan');
        Route::get('kelurahan/{id}', [MainMahasiswaController::class, 'getKelurahan'])->name('kelurahan');
    });

    Route::prefix('cari')->name('cari.')->group(function () {
        Route::get('sekolah', [MainMahasiswaController::class, 'cariSekolah'])->name('sekolah');
        Route::get('jurusan', [MainMahasiswaController::class, 'cariJurusanSekolah'])->name('jurusan');
    });
});
