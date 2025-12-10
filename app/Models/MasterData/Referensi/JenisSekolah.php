<?php

namespace App\Models\MasterData\Referensi;

use Illuminate\Database\Eloquent\Model;

class JenisSekolah extends Model
{
    protected $table = 'm_referensi_jenis_sekolah';

    protected $fillable = [
        'nama',
        'kode',
        'status',
        'created_by',
        'updated_by',
    ];

    public function scopeSearch($query)
    {
        return $query->whereAny(['nama', 'kode'], 'like', '%'.request()->search.'%');
    }
}
