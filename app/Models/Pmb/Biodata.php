<?php

namespace App\Models\Pmb;

use Illuminate\Database\Eloquent\Model;

class Biodata extends Model
{
    protected $table = 'm_biodata';

    protected $fillable = [
        'nik',
        'nokk',
        'nama',
        'email',
        'whatsapp',
        'tanggal_lahir',
        'agama_id',
        'jenis_kelamin',
        'berat_badan',
        'gol_darah',
        'ukuran_baju',
        'tinggi_badan',
        'status_sipil',
        'tempat_lahir',
        'negara_id',
        'alamat',
        'suku',
        'rw',
        'rt',
        'dusun',
        'kelurahan',
        'kode_pos',
        'kecamatan',
        'kode_wilayah',
        'kota',
        'provinsi',
        'ukuran_almamater',
        'created_by',
        'updated_by',
    ];

    public function scopeSearch($query)
    {
        return $query->when(request()->search, function ($query) {
            return $query->whereAny([
                'nama',
                'nik',
                'nokk',
                'email',
                'whatsapp',
            ], 'like', '%'.request()->search.'%');
        });
    }
}
