<?php

namespace App\Models\Prodi;

use Illuminate\Database\Eloquent\Model;

class JenisPresensi extends Model
{
    protected $table = 'm_jenis_presensi';

    protected $fillable = [
        'kode',
        'nama',
        'nilai',
        'chr',
        'status',
        'created_by',
        'updated_by',
    ];
}
