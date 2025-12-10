<?php

namespace App\Models\MasterData\Mahasiswa;

use Illuminate\Database\Eloquent\Model;

class BiodataKantor extends Model
{
    protected $table = 'm_biodata_kantor';

    protected $fillable = [
        'name',
        'alamat',
        'rt',
        'rw',
        'province_id',
        'kota_id',
        'kecamatan_id',
        'desa_id',
        'kode_pos',
        'negara_id',
        'phone',
        'biodata_id',
        'status',
    ];
}
