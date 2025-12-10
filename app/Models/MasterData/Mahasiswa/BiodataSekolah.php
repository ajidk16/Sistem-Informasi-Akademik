<?php

namespace App\Models\MasterData\Mahasiswa;

use App\Models\MasterData\Referensi\JurusanSekolah;
use App\Models\MasterData\Referensi\Sekolah;
use Illuminate\Database\Eloquent\Model;

class BiodataSekolah extends Model
{
    protected $table = 'm_biodata_sekolah';

    protected $fillable = [
        'biodata_id',
        'sekolah_id',
        'jenis_sekolah_id',
        'jurusan_sekolah_id',
        'nisn',
        'tahun_lulus',
        'alamat_sekolah',
        'no_ijazah',
        'nilai_un',
        'nilai_rapor',
        'created_by',
        'updated_by',
    ];

    public function sekolah()
    {
        return $this->belongsTo(Sekolah::class, 'sekolah_id', 'id');
    }

    public function jurusan_sekolah()
    {
        return $this->belongsTo(JurusanSekolah::class, 'jurusan_sekolah_id', 'id');
    }
}
