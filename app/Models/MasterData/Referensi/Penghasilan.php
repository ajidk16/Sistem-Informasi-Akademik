<?php

namespace App\Models\MasterData\Referensi;

use Illuminate\Database\Eloquent\Model;

class Penghasilan extends Model
{
    protected $table = 'm_penghasilan';
    protected $fillable = [
        'nama',
        'status'
    ];
}
