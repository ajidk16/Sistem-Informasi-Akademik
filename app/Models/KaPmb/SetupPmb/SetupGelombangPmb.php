<?php

namespace App\Models\KaPmb\SetupPmb;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Facades\Auth;

class SetupGelombangPmb extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'm_setup_pmb_gelombang';

    // protected $guarded = [];
    protected $fillable = [
        'kode',
        'nama',
        'urutan',
        'format_no_sk',
        'format_no_aplikan',
        'digit_no_aplikan',
        'format_no_pendaftaran',
        'digit_no_pendaftaran',
        'materi_sk',
        'tgl_pra_pkk',
        'tgl_krs',
        'tgl_bimbingan_akademik',
        'tgl_perkuliahan',
        'tahun',
        'status',
        'created_by',
        'updated_by',
        'created_at',
        'updated_at',
        'deleted_at',
        'tgl_pmb_from',
        'tgl_pmb_to',
        'tgl_usm_from',
        'tgl_usm_to',
        'tgl_registrasi_from',
        'tgl_registrasi_to',
        'tgl_pembayaran_from',
        'tgl_pembayaran_to',
        'query_script',
    ];

    // protected $casts = [
    //     'tgl_pmb_from' => 'date',
    //     'tgl_pmb_to' => 'date',
    //     'tgl_usm_from' => 'date',
    //     'tgl_usm_to' => 'date',
    //     'tgl_registrasi_from' => 'date',
    //     'tgl_registrasi_to' => 'date',
    //     'tgl_pembayaran_from' => 'date',
    //     'tgl_pembayaran_to' => 'date',
    //     'tgl_mulai' => 'date',
    //     'tgl_selesai' => 'date',
    //     'tgl_mulai_usm' => 'date',
    //     'tgl_selesai_usm' => 'date',
    //     'tgl_mulai_wawancara' => 'date',
    //     'tgl_selesai_wawancara' => 'date',
    //     'tgl_mulai_registrasi_ulang' => 'date',
    //     'tgl_selesai_registrasi_ulang' => 'date',
    //     'tgl_pra_pkk' => 'date',
    //     'tgl_krs' => 'date',
    //     'tgl_bimbingan_akademik' => 'date',
    //     'tgl_perkuliahan' => 'date',
    //     'status' => 'boolean',
    // ];

    // Boot method to auto-fill created_by and updated_by
    protected static function boot()
    {
        parent::boot();

        static::creating(function ($model) {
            $model->created_by = Auth::id();
            $model->updated_by = Auth::id();
        });

        static::updating(function ($model) {
            $model->updated_by = Auth::id();
        });
    }

    // Scope for active records
    public function scopeActive($query)
    {
        return $query->where('status', true);
    }

    // Scope for specific year
    public function scopeByYear($query, $year)
    {
        return $query->where('tahun', $year);
    }
}
