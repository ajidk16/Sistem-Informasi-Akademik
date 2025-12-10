<?php

namespace App\Models\MasterData\Matakuliah;

use Illuminate\Database\Eloquent\Model;

class Konsentrasi extends Model
{
    protected $table = 'm_konsentrasi';

    protected $fillable = [
        'kode',
        'nama',
        'keterangan',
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
