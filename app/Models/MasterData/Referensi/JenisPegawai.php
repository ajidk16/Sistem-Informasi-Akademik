<?php

namespace App\Models\MasterData\Referensi;

use Illuminate\Database\Eloquent\Model;

class JenisPegawai extends Model
{
    protected $table = 'm_jenis_pegawai';

    protected $fillable = [
        'nama',
        'status',
        'created_by',
        'updated_by',
    ];

    public function scopeSearch($query)
    {
        return $query->when(request()->search, function ($query) {
            return $query->where('nama', 'like', '%'.request()->search.'%');
        });
    }
}
