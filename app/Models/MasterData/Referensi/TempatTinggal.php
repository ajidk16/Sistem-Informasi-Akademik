<?php

namespace App\Models\MasterData\Referensi;

use Illuminate\Database\Eloquent\Model;

class TempatTinggal extends Model
{
    protected $table = 'm_tempat_tinggal';

    protected $fillable = [
        'kode',
        'nama',
        'status',
    ];
}
