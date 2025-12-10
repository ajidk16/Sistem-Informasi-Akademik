<?php

namespace App\Models\Pmb;

use Illuminate\Database\Eloquent\Model;

class BiodataRekening extends Model
{
    protected $table = 'm_biodata_rekening';

    protected $fillable = [
        'biodata_id',
        'bank',
        'nama_rekening',
        'nomor_rekening',
        'nomor_kip',
        'nomor_ukt',
        'nomor_disdik',
        'created_by',
        'updated_by',
    ];
}
