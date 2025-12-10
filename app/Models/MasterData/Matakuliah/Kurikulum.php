<?php

namespace App\Models\MasterData\Matakuliah;

use Illuminate\Database\Eloquent\Model;

class Kurikulum extends Model
{
    protected $table = 'm_kurikulum';

    protected $fillable = [
        'prodi_id',
        'kode',
        'sk',
        'nama',
        'tahun_akademik_id',
        'nama_sesi',
        'jml_sesi',
        'sks_wajib',
        'sks_pilihan',
        'total_sks',
        'status',
        'finalisasi_oleh_dosen',
        'created_by',
        'updated_by',
    ];

    public function tahunAkademik()
    {
        return $this->belongsTo(TahunAkademik::class, 'tahun_akademik_id');
    }

    public function scopeSearch()
    {
        return $this->when(request()->search, function ($query) {
            return $query->whereAny(['kode', 'nama'], 'like', '%'.request()->search.'%');
        });
    }

    public function scopeActive()
    {
        return $this->where('status', 1);
    }
}
