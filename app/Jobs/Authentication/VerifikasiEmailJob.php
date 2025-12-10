<?php

namespace App\Jobs\Authentication;

use App\Mail\Authentication\VerifikasiEmail;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class VerifikasiEmailJob implements ShouldQueue
{
    use Queueable;
    public $user,$url;



    /**
     * Create a new job instance.
     */
    public function __construct($user,$url)
    {
        $this->user = $user;
        $this->url = $url;
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        Log::info("Mengirim email verifikasi ke {$this->user->email}");
        $email = new VerifikasiEmail($this->user,$this->url);
        Mail::to($this->user->email)->send($email);
        Log::info("Email verifikasi telah dikirim ke {$this->user->email}");

    }
}
