<?php

namespace App\Models\KaPmb\SetupPmb;

use Illuminate\Database\Eloquent\Model;

class SetupPmbSumberInformasi extends Model
{
    protected $table = 'm_setup_pmb_sumber_informasi';

    protected $fillable = [
        'kode',
        'nama',
        'catatan',
        'status',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'status' => 'boolean',
    ];
}
