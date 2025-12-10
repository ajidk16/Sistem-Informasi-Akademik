<?php

namespace App\Http\Controllers\Demo;

use App\Http\Controllers\Controller;
use App\Jobs\Authentication\VerifikasiEmailJob;
use App\Mail\Authentication\VerifikasiEmail;
use App\Models\User;
use Illuminate\Http\Request;
use Mail;
class SendEmailController extends Controller
{
    public  function verifikasi()
    {
        $user = User::first();
        $userID = encode($user->id);
        $url = "https://pmb-x-laravel.vercel.app/verifikasi-email/{$userID}";

        Mail::to($user->email)->send(new VerifikasiEmail($user, $url));
//        dispatch(new VerifikasiEmailJob($user, $url));

        return "Email Sent";

    }
}
