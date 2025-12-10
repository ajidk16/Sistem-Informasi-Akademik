<?php

namespace App\Models\MasterData\Mahasiswa;

use Illuminate\Database\Eloquent\Model;

class BiodataOrangTua extends Model
{
    protected $table = 'm_biodata_orang_tua';

    protected $fillable = [
        'ayah_nama',
        'ayah_nik',
        'ayah_tempat_lahir',
        'ayah_tanggal_lahir',
        'ayah_agama_id',
        'ayah_pendidikan_id',
        'ayah_pekerjaan_id',
        'ayah_penghasilan_id',
        'ayah_status_hidup',
        'ibu_nama',
        'ibu_nik',
        'ibu_tempat_lahir',
        'ibu_tanggal_lahir',
        'ibu_agama_id',
        'ibu_pendidikan_id',
        'ibu_pekerjaan_id',
        'ibu_penghasilan_id',
        'ibu_status_hidup',
        'nomor_wa',
        'telepon',
        'handphone',
        'email',
        'alamat',
        'rt',
        'rw',
        'kode_pos',
        'biodata_id',
        'negara',
        'provinsi',
        'kota',
        'kecamatan',
        'kelurahan',
    ];
}
