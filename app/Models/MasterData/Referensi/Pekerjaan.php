<?php

namespace App\Models\MasterData\Referensi;

use Illuminate\Database\Eloquent\Model;

class Pekerjaan extends Model
{
    protected $table = 'm_pekerjaan';
    protected $fillable = [
        'kode',
        'nama',
        'status'
    ];
}
