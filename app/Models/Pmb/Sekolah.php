<?php

namespace App\Models\Pmb;

use Illuminate\Database\Eloquent\Model;

class Sekolah extends Model
{
    protected $table = 'm_referensi_sekolah';

    protected $fillable = [
        'kode',
        'nama',
        'alamat_1',
        'alamat_2',
        'kota',
        'kota_id',
        'provinsi',
        'provinsi_id',
        'kode_pos',
        'jenis_sekolah',
        'telephone',
        'email',
        'website',
        'status',
    ];

    public function scopeSearch($query)
    {
        return $query->when(request()->search, function ($query) {
            return $query->whereAny([
                'nama',
                'kode',
                'alamat_1',
                'alamat_2',
                'kota',
                'provinsi',
            ], 'like', '%'.request()->search.'%');
        });
    }
}
