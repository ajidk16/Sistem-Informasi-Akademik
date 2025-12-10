<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Laravel\Socialite\Facades\Socialite;
use SimpleSoftwareIO\QrCode\Facades\QrCode;

class SocialiteController extends Controller
{
    public function redirectToProvider($provider)
    {
        return Socialite::driver($provider)->redirect();
    }

    public function handleProvideCallback($provider)
    {
        try {
            $user = Socialite::driver('google')->user();
            $findUser = User::where('email', $user->email)->first();
            if ($findUser) {
                Auth::login($findUser);

                return redirect()->route('dashboard');
            } else {
                request()->session()->flash('message', 'Email '.$user->email.' tidak terdaftar');

                return redirect()->route('login');
            }
        } catch (\Exception $e) {

            return redirect()->route('login')->withErrors(['email' => 'Google Login Error '.$e->getMessage()]);
        }
    }

    public function qrcode()
    {
        $data = QrCode::size(512)
            ->format('png')
            ->merge(public_path('assets/images/sci-logo.png'))
            ->errorCorrection('M')
            ->generate(
                'https://twitter.com/HarryKir',
            );

        return response($data)
            ->header('Content-type', 'image/png');
    }

    public function qrcodePage()
    {
        // Sample data untuk QR Code
        $qrData = [
            'website' => 'https://siakad.com',
            'profile' => route('dashboard'),
            'contact' => 'mailto:info@siakad.com',
            'phone' => 'tel:+62123456789',
            'wifi' => 'WIFI:T:WPA;S:MyNetwork;P:MyPassword;;',
            'vcard' => "BEGIN:VCARD\nVERSION:3.0\nFN:SIAKAD Admin\nORG:SIAKAD University\nTEL:+62123456789\nEMAIL:admin@siakad.com\nURL:https://siakad.com\nEND:VCARD",
            'location' => 'geo:-8.5069,115.2625?q=Universitas+SIAKAD',
        ];

        return inertia('qrcode/index', [
            'qrData' => $qrData,
            'qrEndpoint' => route('qrcode.generate'),
        ]);
    }

    public function generateQrCode(Request $request)
    {
        $text = $request->input('text', 'https://siakad.com');
        $size = $request->input('size', 256);
        $format = $request->input('format', 'png');
        $errorCorrection = $request->input('error_correction', 'M');
        $withLogo = $request->input('with_logo', false);

        $qrCode = QrCode::format($format)
            ->size($size)
            ->errorCorrection($errorCorrection)
            ->errorCorrection('H');

        // Add logo if requested and file exists
        if ($withLogo && file_exists(public_path('assets/images/sci-logo.png'))) {

            $qrCode->merge(public_path('assets/images/sci-logo.png'), 0.3, true);
        }

        $data = $qrCode->generate($text);

        return response($data)
            ->header('Content-type', "image/{$format}")
            ->header('Content-Disposition', 'inline; filename="qrcode.'.$format.'"');
    }
}
