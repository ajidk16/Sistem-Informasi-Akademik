<?php

namespace App\Models\MasterData;

use Illuminate\Database\Eloquent\Model;

class GoogleRecaptcha extends Model
{
    protected $table = 'm_google_recaptcha';

    protected $fillable = [
        'url',
        'site_key',
        'secret_key',
        'status',
        'created_by',
        'updated_by',
    ];
}
