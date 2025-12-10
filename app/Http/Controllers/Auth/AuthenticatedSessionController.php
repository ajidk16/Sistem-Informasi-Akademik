<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Inertia\Response;
use App\Rules\Recaptcha;

class AuthenticatedSessionController extends Controller
{
    /**
     * Show the login page.
     */
    public function create(Request $request): Response
    {
        return Inertia::render('auth/login', [
            'canResetPassword' => Route::has('password.request'),
            'status' => $request->session()->get('status'),
        ]);
    }

    /**
     * Handle an incoming authentication request.
     */
    public function store(LoginRequest $request): RedirectResponse
    {
            // Ambil input login (bisa email atau username)
            $login = $request->input('email'); // field form tetap 'email' (atau ganti ke 'login' jika di frontend)
            $password = $request->input('password');
            // Cari user berdasarkan email atau username
            $user = User::where('email', $login)
                ->orWhere('username', $login)
                ->first();
            $response = Http::asForm()->post(config('services.recaptcha.url'), [
                'secret'   => config('services.recaptcha.secret_key'),
                'response' => $request->token,
            ]);
            $json = $response->json();
            if (empty($json['success']) || !isset($json['score']) || $json['score'] < 0.5) {
                return back()->withErrors([
                    'token' => 'Mohon Bersabar, Anda bukan Robot.',
                ]);
            }

            // Jika user tidak ditemukan atau status = 0, tolak login
            if (! $user) {
                activity('Login Failed')
                    ->withProperties([
                        'login' => $login,
                        'ip' => $request->ip(),
                        'user_agent' => $request->userAgent(),
                    ])
                    ->event('login failed')
                    ->log('Percobaan login gagal dengan identitas: '.$login);
                return back()->withErrors([
                    'email' => 'Akun '.$login.' tidak ditemukan ',
                ]);
            } elseif ($user->status === 0) {
                return back()->withErrors([
                    'email' => 'Akun tidak aktif. Silakan hubungi administrator.',
                ]);
            }

            // Set input email ke email user (agar LoginRequest::authenticate tetap jalan)
            $request->merge(['email' => $user->email]);
            $user_login = $user->username ?? $user->email;
            $request->authenticate();
            $request->session()->regenerate();
            // Tambah activity log
            activity('Login')
                ->causedBy(Auth::user())
                ->performedOn($user)
                ->event('login')
                ->withProperties([
                    'ip' => $request->ip(),
                    'user_agent' => $request->userAgent(),
                ])
                ->log('User '.$user_login.' berhasil login');

            return redirect()->intended(route('dashboard', absolute: false));
    }

    /**
     * Destroy an authenticated session.
     */
    public function destroy(Request $request): RedirectResponse
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/');
    }
}
