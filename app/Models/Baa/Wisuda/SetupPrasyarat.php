<?php

namespace App\Models\Baa\Wisuda;

use Illuminate\Database\Eloquent\Model;

class SetupPrasyarat extends Model
{
    protected $table = 'm_wisuda_prasyarat';

    protected $fillable = [
        'fakultas_id',
        'kode',
        'nama',
        'created_by',
        'updated_by',
    ];
}
