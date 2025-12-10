<?php

namespace App\Models\MasterData\Referensi;

use Illuminate\Database\Eloquent\Model;

class UkuranBaju extends Model
{
    protected $table = 'm_ukuran_baju';

    protected $fillable = [
        'name',
        'kode',
    ];
}
