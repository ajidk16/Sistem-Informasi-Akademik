<?php

namespace App\Models\MasterData;

use Illuminate\Database\Eloquent\Model;

class Kelompok extends Model
{
    protected $table = 'm_kelompok';

    protected $fillable = [
        'kode',
        'nama',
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

    public function scopeActive()
    {
        return $this->where('status', 'aktif');
    }
}
