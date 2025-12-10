<?php

namespace App\Models\MasterData\Referensi;

use Illuminate\Database\Eloquent\Model;

class Jenjang extends Model
{
    protected $table = 'm_jenjang';

    protected $guarded = [];

    protected $fillable = [
        'kode',
        'nama',
        'status',
        'created_by',
        'updated_by',
    ];

    public function scopeSearch($query)
    {
        return $this->when(request()->search, function ($query) {
            return $query->whereAny(['kode', 'nama'], 'like', '%'.request()->search.'%');
        });
    }

    public function scopeActive($query)
    {
        return $this->where('status', 'aktif');
    }
}
