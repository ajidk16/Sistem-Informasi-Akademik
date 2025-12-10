<?php

namespace App\Models\MasterData;

use Illuminate\Database\Eloquent\Model;

class Program extends Model
{
    protected $table = 'm_program';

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
        return $query->where('status', 'aktif');
    }
}
