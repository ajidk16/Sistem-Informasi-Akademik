<?php

namespace App\Models\MasterData;

use Illuminate\Database\Eloquent\Model;

class Golongan extends Model
{
    protected $table = 'm_golongan';

    protected $fillable = [
        'kode',
        'kategori',
        'pangkat',
        'nama',
        'tunjangan_fungsional',
        'tunjangan_sks',
        'tunjangan_transport',
        'tunjangan_tetap',
        'prodi_id',
        'status',
        'created_by',
        'updated_by',
    ];

    public function scopeSearch()
    {
        return $this->when(request('search'), function ($search) {
            return $search->whereAny(['kode', 'nama'], 'like', '%'.request('search').'%');
        });
    }

    public function scopeActive($query)
    {
        return $this->where('status', 'aktif');
    }
}
