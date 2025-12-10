<?php

namespace App\Models\MasterData\Mahasiswa;

use Illuminate\Database\Eloquent\Model;

class BiodataAsalPT extends Model
{
    protected $table = 'm_biodata_asal_perguruan_tinggi';

    protected $fillable = [
        'biodata_id',
        'asal_pt_id',
        'prodi_id',
        'tahun_lulus',
        'no_sk_pindahan',
        'tanggal_sk_pindahan',
        'jumlah_transfer_sks',
        'ipk',
        'created_by',
        'updated_by',
    ];
}
