<?php

namespace App\Models\Prodi;

use App\Models\MasterData\KaBaa\TahunAkademik;
use App\Models\Trx\PresensiMahasiswa;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;

class JadwalMengajar extends Model
{
    protected $table = 'trx_jadwal_mengajar';

    protected $guarded = ['id', 'created_at', 'updated_at'];

    protected $casts = [
        'jam_mulai' => 'datetime:H:i',
        'jam_selesai' => 'datetime:H:i',
    ];

    protected $appends = ['jam_mulai_short', 'jam_selesai_short', 'uuid'];

    public function getUuidAttribute(): string
    {
        return encode($this->id);
    }

    public function getJamMulaiShortAttribute(): string
    {
        return $this->jam_mulai ? substr($this->jam_mulai->format('H:i'), 0, 5) : '';
    }

    public function getJamSelesaiShortAttribute(): string
    {
        return $this->jam_selesai ? substr($this->jam_selesai->format('H:i'), 0, 5) : '';
    }

    public function tahunAkademik()
    {
        return $this->belongsTo(TahunAkademik::class, 'tahun_akademik_id');
    }

    public function jadwalKuliah()
    {
        return $this->belongsTo(JadwalKuliah::class, 'jadwal_kuliah_id');
    }

    public function presensiMahasiswa()
    {
        return $this->belongsTo(PresensiMahasiswa::class, 'id', 'jadwal_mengajar_id');
    }

    public function dosen()
    {
        return $this->belongsTo(User::class, 'dosen_id');
    }

    public function scopeDosen($query)
    {
        return $query->whereHas('roles', function ($q) {
            $q->where('name', 'DOSEN');
        });
    }

    public static function boot()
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
