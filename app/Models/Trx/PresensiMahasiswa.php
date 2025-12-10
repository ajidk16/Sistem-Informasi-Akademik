<?php

namespace App\Models\Trx;

use App\Models\MasterData\Mahasiswa\Mahasiswa;
use App\Models\Prodi\JadwalKuliah;
use App\Models\Prodi\JadwalMengajar;
use App\Models\Prodi\JenisPresensi;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;

class PresensiMahasiswa extends Model
{
    protected $table = 'trx_presensi_mahasiswa';

    protected $fillable = [
        'jadwal_kuliah_id',
        'jadwal_mengajar_id',
        'krs_id',
        'mahasiswa_id',
        'jenis_presensi_id',
        'tanggal',
        'jam',
        'catatan',
        'qrcode',
        'nilai',
        'created_by',
        'updated_by',
    ];

    public function jadwalKuliah()
    {
        return $this->belongsTo(JadwalKuliah::class, 'jadwal_kuliah_id');
    }

    public function jadwalMengajar()
    {
        return $this->belongsTo(JadwalMengajar::class, 'jadwal_mengajar_id');
    }

    // public function krs()
    // {
    //     return $this->belongsTo(Krs::class, 'krs_id');
    // }

    public function mahasiswa()
    {
        return $this->belongsTo(Mahasiswa::class, 'mahasiswa_id');
    }

    public function jenisPresensi()
    {
        return $this->belongsTo(JenisPresensi::class, 'jenis_presensi_id');
    }

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($model) {
            if (Auth::check()) {
                $model->created_by = Auth::id();
            }
        });

        static::updating(function ($model) {
            if (Auth::check()) {
                $model->updated_by = Auth::id();
            }
        });
    }
}
