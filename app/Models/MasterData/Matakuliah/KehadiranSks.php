<?php

namespace App\Models\MasterData\Matakuliah;

use App\Models\MasterData\Prodi;
use Illuminate\Database\Eloquent\Model;

class KehadiranSks extends Model
{
    protected $table = 'm_matkul_kehadiran_sks';

    protected $fillable = [
        'prodi_id',
        'sks',
        'status',
        'kehadiran',
        'maksimum_absen',
        'created_by',
        'updated_by',
    ];

    public function prodi()
    {
        return $this->hasOne(Prodi::class, 'id', 'prodi_id');
    }
}
