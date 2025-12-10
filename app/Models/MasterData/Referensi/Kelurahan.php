<?php

namespace App\Models\MasterData\Referensi;

use Illuminate\Database\Eloquent\Model;

class Kelurahan extends Model
{
    protected $table = 'm_kelurahan';

    protected $fillable = [
        'name',
        'district_id',
    ];
}
