<?php

namespace App\Models\MasterData\Referensi;

use Illuminate\Database\Eloquent\Model;

class PendidikanTerakhir extends Model
{
    protected $table = 'm_referensi_pendidikan_terakhir';

    protected $fillable = [
        'nama',
        'kode',
        'status',
        'created_by',
        'updated_by',
    ];

    public function scopeSearch($query)
    {
        return $query->where('nama', 'like', '%'.request()->search.'%');
    }
}
