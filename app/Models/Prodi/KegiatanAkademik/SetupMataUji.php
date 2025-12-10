<?php

namespace App\Models\Prodi\KegiatanAkademik;

use App\Models\MasterData\KaBaa\TahunAkademik;
use App\Models\MasterData\Kampus;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;

class SetupMataUji extends Model
{
    protected $table = 'm_prodi_kegiatan_mata_uji';

    protected $fillable = [
        'kode',
        'nama',
        'kegiatan_id',
        'isi_materi',
        'keterangan',
        'kampus_id',
        'status',

    ];

    protected $hidden = [
        'created_by',
        'updated_by',
    ];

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

    public function scopeSearch($query, $search = null)
    {
        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('nama', 'like', "%{$search}%");
            });
        }

        return $query;
    }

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
