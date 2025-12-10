<?php


use App\Http\Controllers\Auth\SocialiteController;
use App\Http\Controllers\KaBAA\TahunAkademikController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('auth/login', [
        'canResetPassword' => Route::has('password.request'),
        'status' => session('status'),
    ]);
})->name('home')->middleware('guest');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
    Route::get('/verifikasi/email', [App\Http\Controllers\Demo\SendEmailController::class, 'verifikasi'])->name('verifikasi.email');

    // QR Code Routes
    Route::get('/qrcode', [SocialiteController::class, 'qrcodePage'])->name('qrcode.page');
    Route::get('/qrcode/generate', [SocialiteController::class, 'generateQrCode'])->name('qrcode.generate');
    Route::get('/qrcode/demo', function () {
        return Inertia::render('qrcode/demo');
    })->name('qrcode.demo');
    Route::get('/qrcode/scanner', function () {
        return Inertia::render('qrcode/scanner');
    })->name('qrcode.scanner');
    Route::get('/qrcode/attendance', function () {
        return Inertia::render('qrcode/attendance');
    })->name('qrcode.attendance');

    // Certificate Routes
    Route::get('/certificate/generator', [App\Http\Controllers\Demo\CertificateController::class, 'showForm'])->name('certificate.form');
    Route::post('/certificate/generate', [App\Http\Controllers\Demo\CertificateController::class, 'generateCertificate'])->name('certificate.generate');
    Route::post('/certificate/preview', [App\Http\Controllers\Demo\CertificateController::class, 'previewCertificate'])->name('certificate.preview');

    Route::prefix('dashboard')->group(function () {

        // KaPMB Routes
        require base_path('routes/web/kapmb.php');

        // Pmb Routes
        require base_path('routes/web/pmb.php');

        Route::prefix('kabaa')->name('kabaa.')->group(function () {
            Route::resource('tahun-akademik', TahunAkademikController::class)->except(['delete']);
        });

        require base_path('routes/web/bauk.php');

        // baa Routes
        require base_path('routes/web/baa.php');
        // Prodi Routes
        require base_path('routes/web/prodi.php');

        // Dosen Routes
        require base_path('routes/web/dosen.php');

        // Mahasiswa Routes
        require base_path('routes/web/mahasiswa.php');

        // Tata Usaha Routes
        require base_path('routes/web/tu.php');

        // DBPTA Routes
        require base_path('routes/web/dbpta.php');

        // Authorization Routes
        require base_path('routes/web/authorization.php');

        // Master Data Routes
        require base_path('routes/web/master-data.php');
        require base_path('routes/web/utility.php');

    });
});

// filter
require __DIR__ . '/web/filter.php';

// Socialite Routes
Route::get('/auth/{provider}', [SocialiteController::class, 'redirectToProvider']);
Route::get('/auth/{provider}/callback', [SocialiteController::class, 'handleProvideCallback']);

// Certificate Validation (Public)
Route::get('/certificate/validate/{certificateNumber}', [App\Http\Controllers\Demo\CertificateController::class, 'validateCertificate'])->name('certificate.validate');

// Health check endpoint for deployment
Route::get('/health-check', function () {
    return response()->json([
        'status' => 'ok',
        'timestamp' => now()->toISOString(),
        'app' => config('app.name'),
        'version' => config('app.version', '1.0.0'),
    ]);
});

// Demo Routes
Route::middleware(['auth', 'verified'])->prefix('demo')->name('demo.')->group(function () {
    Route::get('/combobox', [App\Http\Controllers\Demo\ComboboxController::class, 'index'])->name('combobox');
});



require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
