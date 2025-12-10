<?php

namespace App\Models\Prodi\KegiatanAkademik;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;

class Presensi extends Model
{
    protected $table = 'm_prodi_kegiatan_presensi';

    protected $fillable = [
        'kegiatan_kelompok_id',
        'peserta_id',
        'nama',
        'sebagai',
        'hadir',
        'nomor_sertifikat',
        'cetak',
        'tanggal_cetak',
        'whatsapp',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'hadir' => 'boolean',
        'cetak' => 'boolean',
        'tanggal_cetak' => 'datetime',
    ];

    public function kegiatan()
    {
        return $this->belongsTo(Kegiatan::class, 'kegiatan_kelompok_id');
    }

    public static function boot()
    {
        parent::boot();

        static::creating(function ($model) {
            $model->created_by = Auth::id();
        });

        static::updating(function ($model) {
            $model->updated_by = Auth::id();
        });
    }
}
