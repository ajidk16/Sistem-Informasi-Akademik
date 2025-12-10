<?php

namespace App\Models\MasterData;

use Illuminate\Database\Eloquent\Model;

class WaGateway extends Model
{
    //
    protected $table = 'm_wa_gateway';

    protected $fillable = [
        'url',
        'id_device',
        'token',
        'phone',
        'footer',
        'status',
        'konfirmasi_wa',
        'created_by',
        'updated_by',
    ];
}
