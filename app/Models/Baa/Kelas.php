<?php

namespace App\Models\Baa;

use App\Models\MasterData\KaBaa\TahunAkademik;
use App\Models\MasterData\Kampus;
use App\Models\MasterData\Prodi;
use App\Models\MasterData\Program;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Facades\Auth;

class Kelas extends Model
{
    use SoftDeletes;

    protected $table = 'm_kelas';

    protected $fillable = [
        'nama',
        'program_id',
        'prodi_id',
        'kampus_id',
        'tahun_id',
        'kapasitas_max',
        'kapasitas_min',
        'status',
        'created_by',
        'updated_by',
    ];

    public function scopeSearch($query)
    {
        return $query->when(request()->search, function ($query) {
            return $query->whereAny([
                'nama',
            ], 'like', '%'.request()->search.'%');
        });
    }

    /**
     * Relasi ke tabel m_program
     */
    public function program()
    {
        return $this->belongsTo(Program::class, 'program_id');
    }

    /**
     * Relasi ke tabel m_prodi
     */
    public function prodi()
    {
        return $this->belongsTo(Prodi::class, 'prodi_id');
    }

    /**
     * Relasi ke tabel m_kampus
     * */
    public function kampus()
    {
        return $this->belongsTo(Kampus::class, 'kampus_id');
    }

    public function tahunAkademik()
    {
        return $this->belongsTo(TahunAkademik::class, 'tahun_id');
    }

    public function scopeActive($query)
    {
        return $query->where('status', true);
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
}
