<?php

namespace App\Models\MasterData\Referensi;

use Illuminate\Database\Eloquent\Model;

class Agama extends Model
{
    protected $table = 'm_agama';

    protected $fillable = [
        'kode',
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

    public function scopeActive($query)
    {
        return $query->where('status', true);
    }
}
