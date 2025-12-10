<?php

namespace App\Models\MasterData\Matakuliah;

use App\Models\MasterData\Prodi;
use Illuminate\Database\Eloquent\Model;

class PaketMatakuliah extends Model
{
    protected $table = 'm_matkul_paket_matakuliah';

    protected $fillable = [
        'prodi_id',
        'kurikulum_id',
        'name',
        'deskripsi',
        'status',
        'created_by',
        'updated_by',
    ];

    public function prodi()
    {
        return $this->hasOne(Prodi::class, 'id', 'prodi_id');
    }

    public function kurikulum()
    {
        return $this->hasOne(Kurikulum::class, 'id', 'kurikulum_id');
    }
}
