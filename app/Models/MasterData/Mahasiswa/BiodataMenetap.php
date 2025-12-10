<?php

namespace App\Models\MasterData\Mahasiswa;

use Illuminate\Database\Eloquent\Model;

class BiodataMenetap extends Model
{
    protected $table = 'm_biodata_menetap';

    protected $fillable = [
        'jenis_tempat_tinggal_id',
        'alat_transportasi_id',
        'nomor_kendaraan',
        'jarak_dari_kampus',
        'alamat',
        'rt',
        'rw',
        'biodata_id',
        'kode_pos',
        'negara',
        'province_id',
        'kota',
        'kecamatan',
        'kelurahan',
    ];
}
