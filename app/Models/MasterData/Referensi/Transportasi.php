<?php

namespace App\Models\MasterData\Referensi;

use Illuminate\Database\Eloquent\Model;

class Transportasi extends Model
{
    protected $table = 'm_transportasi';

    protected $fillable = [
        'nama',
        'status',
    ];
}
