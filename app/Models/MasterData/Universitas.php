<?php

namespace App\Models\MasterData;

use Illuminate\Database\Eloquent\Model;

class Universitas extends Model
{
    protected $table = 'universitas';

    protected $fillable = [
        'kode_universitas',
        'kode_perguruan_tinggi',
        'name',
        'yayasan',
        'tanggal_berdiri',
        'alamat',
        'kota',
        'kode_pos',
        'phone',
        'fax',
        'email',
        'website',
        'no_akta',
        'tanggal_akta',
        'no_pengesahan',
        'logo',
        'status',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'tanggal_berdiri' => 'date:Y-m-d',
        'tanggal_akta' => 'date:Y-m-d',
    ];

    public function scopeSearch()
    {
        return $this->when(request('search'), function ($search) {
            return $search->whereAny(['kode_universitas', 'kode_perguruan_tinggi'], 'like', '%'.request('search').'%');
        });
    }
}
