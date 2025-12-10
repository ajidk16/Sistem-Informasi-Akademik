<?php

namespace App\Models\Prodi\KegiatanAkademik;

use App\Models\MasterData\KaBaa\TahunAkademik;
use App\Models\MasterData\Kampus;
use Illuminate\Database\Eloquent\Model;

class ProdiKelompok extends Model
{
    protected $table = 'm_prodi_kegiatan_kelompok';

    protected $fillable = [
        'kegiatan_id',
        'kampus_id',
        'tahun_id',
        'nama',
        'kapasitas_min',
        'kapasitas_max',
        'status',
        'created_by',
        'updated_by',
    ];

    public function kegiatan()
    {
        return $this->belongsTo(Kegiatan::class, 'kegiatan_id');
    }

    public function kampus()
    {
        return $this->belongsTo(Kampus::class, 'kampus_id');
    }

    public function tahun()
    {
        return $this->belongsTo(TahunAkademik::class, 'tahun_id');
    }
}
