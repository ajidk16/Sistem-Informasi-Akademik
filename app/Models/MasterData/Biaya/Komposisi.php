<?php

namespace App\Models\MasterData\Biaya;

use Illuminate\Database\Eloquent\Model;

class Komposisi extends Model
{
    protected $table = 'm_biaya_komposisi';

    protected $fillable = [
        'nama',
        'keterangan',
        'status',
        'created_by',
        'updated_by',
    ];

    public function scopeSearch()
    {
        return $this->when(request('search'), function ($search) {
            return $search->whereAny(['nama', 'keterangan'], 'like', '%'.request('search').'%');
        });
    }
}
