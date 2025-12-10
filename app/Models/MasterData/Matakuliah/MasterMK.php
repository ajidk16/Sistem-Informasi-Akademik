<?php

namespace App\Models\MasterData\Matakuliah;

use Illuminate\Database\Eloquent\Model;

class MasterMK extends Model
{
    protected $table = 'm_master_mk';

    protected $fillable = [
        'kode',
        'nama',
        'sks_tatapmuka',
        'sks_praktek',
        'sks_praktek_lapangan',
        'sks_simulasi',
        'total_sks',
        'status',
        'created_by',
        'updated_by',
    ];

    public function scopeSearch()
    {
        return $this->when(request()->search, function ($query) {
            return $query->whereAny(['kode', 'nama'], 'like', '%'.request()->search.'%');
        });
    }

    public function scopeActive()
    {
        return $this->where('status', 1);
    }
}
