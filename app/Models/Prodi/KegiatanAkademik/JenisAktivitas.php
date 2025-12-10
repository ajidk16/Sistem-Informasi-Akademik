<?php

namespace App\Models\Prodi\KegiatanAkademik;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;

class JenisAktivitas extends Model
{
    protected $table = 'm_jenis_aktivitas';

    protected $fillable = [
        'nama',
        'kode',
        'keterangan',
        'non_akademik',
        'mbkm',
        'ta',
        'status',
    ];

    public function scopeSearch($query, $search = null)
    {
        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('nama', 'LIKE', "%{$search}%")
                    ->orWhere('kode', 'LIKE', "%{$search}%")
                    ->orWhere('keterangan', 'LIKE', "%{$search}%");
            });
        }

        return $query;
    }

    public function scopeActive($query)
    {
        return $query->where('status', true);
    }

    protected static function boot()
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
}
