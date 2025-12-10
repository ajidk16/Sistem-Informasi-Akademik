<?php

namespace App\Models\MasterData\Referensi;

use Illuminate\Database\Eloquent\Model;

class Sekolah extends Model
{
    protected $table = 'm_referensi_sekolah';

    protected $guarded = ['id'];

    protected $casts = [
        'status' => 'boolean',
    ];

    public function scopeSearch($query)
    {
        return $query->whereAny(['nama', 'kode'], 'like', '%'.request()->search.'%');
    }
}
