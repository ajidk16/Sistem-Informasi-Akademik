<?php

namespace App\Models\MasterData\Referensi;

use Illuminate\Database\Eloquent\Model;

class UnitOrganisasi extends Model
{
    protected $table = 'm_unit_organisasi';

    protected $fillable = [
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
        return $query->where('status', 'aktif');
    }
}
