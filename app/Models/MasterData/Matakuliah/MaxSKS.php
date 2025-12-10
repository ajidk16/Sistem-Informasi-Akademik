<?php

namespace App\Models\MasterData\Matakuliah;

use App\Models\MasterData\Kelompok;
use App\Models\MasterData\Prodi;
use Illuminate\Database\Eloquent\Model;

class MaxSKS extends Model
{
    protected $table = 'm_matkul_maxsks';

    protected $fillable = [
        'prodi_id',
        'dari_ips',
        'sampai_ips',
        'sks',
        'kelompok_id',
        'semester_pendek',
        'status',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'semester_pendek' => 'boolean',
        'status' => 'boolean',
        'dari_ips' => 'integer',
        'sampai_ips' => 'integer',
        'sks' => 'integer',
    ];

    public function prodi()
    {
        return $this->hasOne(Prodi::class, 'id', 'prodi_id');
    }

    public function kelompok()
    {
        return $this->hasOne(Kelompok::class, 'id', 'kelompok_id');
    }
}
