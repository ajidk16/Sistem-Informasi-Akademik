<?php

namespace App\Models\MasterData\Mahasiswa;

use Illuminate\Database\Eloquent\Model;

class BiodataAsalSekolah extends Model
{
    protected $table = 'm_biodata_asal_sekolah';

    protected $fillable = [
        'sekolah_id',
        'jenis_sekolah',
        'kode_jurusan',
        'tahun_lulus',
        'nisn',
        'nilai_sekolah',
        'nps',
        'nomor_ijazah',
        'biodata_id',
        'status',
    ];
}
