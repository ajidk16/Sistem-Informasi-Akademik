<?php

namespace App\Models\MasterData\Referensi;

use Illuminate\Database\Eloquent\Model;

class PosisiPegawai extends Model
{
    protected $table = 'm_posisi_pegawai';

    protected $fillable = [
        'kode',
        'nama',
        'def',
        'honor_mengajar',
        'status',
        'created_by',
        'updated_by',
    ];

    public function scopeSearch($query)
    {
        $query->where('nama', 'like', '%'.request()->search.'%');

        return $query;
    }
}
