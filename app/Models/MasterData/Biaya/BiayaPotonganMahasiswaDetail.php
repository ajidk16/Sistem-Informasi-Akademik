<?php

namespace App\Models\MasterData\Biaya;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class BiayaPotonganMahasiswaDetail extends Model
{
    protected $table = 'm_biaya_potongan_mahasiswa_details';

    protected $fillable = [
        'm_biaya_potongan_id',
        'm_biaya_potongan_mahasiswa_id',
        'tambahan_nama',
        'jenis',
        'prioritas',
        'jumlah',
        'nominal',
        'kali_sesi',
        'per_sesi',
        'mulai_sesi',
        'otomatis',
        'per_matakuliah',
        'konversi',
        'per_sks',
        'per_lab',
        'remedial',
        'praktek_kerja',
        'semester_pendek',
        'saat_id',
        'grade_nilai',
        'grade_ipk',
        'status_kelompok',
        'status',
        'script',
        'script_text',
        'status_awal_id',
        'status_mahasiswa_id',
        'status_potongan_id',
        'status_kelompok_id',
        'grade_nilai_id',
        'created_by',
        'updated_by',
    ];


    public function bipot_mahasiswa()
    {
        return $this->belongsTo(BiayaPotonganMahasiswa::class, 'm_biaya_potongan_mahasiswa_id');
    }

    public function bipot()
    {
        return $this->belongsTo(BiayaPotongan::class, 'm_biaya_potongan_id', 'id');
    }
}
