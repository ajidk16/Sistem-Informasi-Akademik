<?php

namespace App\Models\Prodi\KegiatanAkademik;

use App\Models\MasterData\Fakultas;
use App\Models\MasterData\KaBaa\TahunAkademik;
use App\Models\MasterData\Kampus;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;

class Kegiatan extends Model
{
    protected $table = 'm_kegiatan_akademik';

    protected $fillable = [
        'qrcode',
        'token',
        'tanggal',
        'kode_kegiatan',
        'nama',
        'materi',
        'keterangan',
        'tahun_akademik_id',
        'jenis_aktivitas_id',
        'kampus_id',
        'fakultas_id',
        'file',
        'file_2',
        'materi_sertifikat',
        'format_nomor',
        'pejabat',
        'status',
        'created_by',
        'updated_by',
    ];

    public $timestamps = true;

    public function tahunAkademik()
    {
        return $this->belongsTo(TahunAkademik::class, 'tahun_akademik_id');
    }

    public function jenisAktivitas()
    {
        return $this->belongsTo(JenisAktivitas::class, 'jenis_aktivitas_id');
    }

    public function kampus()
    {
        return $this->belongsTo(Kampus::class, 'kampus_id');
    }

    public function fakultas()
    {
        return $this->belongsTo(Fakultas::class, 'fakultas_id');
    }

    public function scopeSearch($query, $search = null)
    {
        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('nama', 'LIKE', "%{$search}%")
                    ->orWhere('kode_kegiatan', 'LIKE', "%{$search}%")
                    ->orWhere('keterangan', 'LIKE', "%{$search}%");
            });
        }

        return $query;
    }

    public static function boot()
    {
        parent::boot();

        static::creating(function ($model) {
            if (Auth::check()) {
                $model->created_by = Auth::id();
                $model->updated_by = Auth::id();
            }
        });

        static::updating(function ($model) {
            if (Auth::check()) {
                $model->updated_by = Auth::id();
            }
        });
    }

    public function kelompok()
    {
        return $this->hasMany(ProdiKelompok::class, 'kelompok_id');
    }
}
