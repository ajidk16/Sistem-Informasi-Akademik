<?php

namespace App\Models\MasterData\Biaya;

use Illuminate\Database\Eloquent\Model;

class Beasiswa extends Model
{
    protected $table = 'm_biaya_beasiswa';

    protected $fillable = [
        'grade_ipk',
        'ipk_min',
        'ipk_max',
        'sks_min',
        'keterangan',
        'status',
        'created_by',
        'updated_by',
    ];

    public function scopeSearch($query)
    {
        return $query->when(request('search'), function ($q) {
            return $q->where('grade_ipk', 'like', '%'.request('search').'%');
        });
    }

    public function scopeActive($query)
    {
        return $query->where('status', 1);
    }
}
