<?php

namespace App\Models\MasterData;

use Illuminate\Database\Eloquent\Model;

class JenisArsip extends Model
{
    protected $fillable = [
        'name',
        'kode',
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
}
