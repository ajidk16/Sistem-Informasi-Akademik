<?php

use App\Models\Feeder\ConfigAkun;
use Illuminate\Support\Facades\Http;

if (! function_exists('loginFeeder')) {
    function loginFeeder()
    {
        $akun = ConfigAkun::first();
        $live = $akun->live ? "/ws/live2.php" : "/ws/sanbox.php";
        $response = Http::withHeaders([
            'Content-Type' => 'application/json',
        ])->post($akun->url.":".$akun->port.$live,[
            'act' => 'GetToken',
            'username' => $akun->username,
            'password' => $akun->password,
        ]);
        $data = $response->json(); // hasil JSON
        $token =  $data['data']['token'];

        return $token;
    }
}

if (! function_exists('getFeeder')) {
    function getFeeder($action,$filter = "",$order = "",$limit =10)
    {
                $token = loginFeeder();

                $akun = ConfigAkun::first();

                $live = $akun->live ? "/ws/live2.php" : "/ws/sanbox.php";

                $response_get = Http::withHeaders([
                    'Content-Type' => 'application/json',
                ])->post($akun->url.":".$akun->port.$live,[
                    'act' => $action,
                    'token' => $token,
                    'filter' => $filter,
                    'limit' => $limit,
                ]);

                $data = $response_get->json();
                return $data['data'];
    }
}
