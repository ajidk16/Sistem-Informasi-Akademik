<?php

namespace App\Models\MasterData\Matakuliah;

use Illuminate\Database\Eloquent\Model;

class Nilai extends Model
{
    protected $table = 'm_matkul_nilai';

    protected $fillable = [
        'nilai',
        'bobot',
        'lulus',
        'nilai_min',
        'nilai_max',
        'hitung_ipk',
        'remedial',
        'keterangan',
        'status',
        'created_by',
        'updated_by',
    ];
}
