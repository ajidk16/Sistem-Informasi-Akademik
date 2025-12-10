<?php

namespace App\Models\MasterData\Referensi;

use Illuminate\Database\Eloquent\Model;

class JenisBiaya extends Model
{
    protected $table = 'm_referensi_jenis_biaya';

    protected $fillable = [
        'name',
        'status',
        'created_by',
        'updated_by',
    ];
}
