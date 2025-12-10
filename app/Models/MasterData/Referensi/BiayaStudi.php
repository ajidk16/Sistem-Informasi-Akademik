<?php

namespace App\Models\MasterData\Referensi;

use Illuminate\Database\Eloquent\Model;

class BiayaStudi extends Model
{
    protected $table = 'm_referensi_biaya_studi';

    protected $fillable = [
        'nama',
        'kode',
        'beasiswa',
        'status',
        'created_by',
        'updated_by',
    ];

    public function scopeSearch($query)
    {
        return $query->whereAny(['nama', 'kode'], 'like', '%'.request()->search.'%');
    }
}
