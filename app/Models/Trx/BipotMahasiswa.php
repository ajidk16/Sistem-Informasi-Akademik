<?php

namespace App\Models\Trx;

use App\Models\MasterData\Biaya\BiayaPotongan;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Facades\Auth;

class BipotMahasiswa extends Model
{
    use SoftDeletes;

    protected $table = 'trx_bipot_mahasiswa';

    protected $fillable = [
        'kampus_id',
        'print',
        'pmb_id',
        'mahasiswa_id',
        'tahun_id',
        'bipot_detail_id',
        'bipot_id',
        'tambahan_nama',
        'urut',
        'trx_kode',
        'jumlah',
        'nominal',
        'bayar',
        'dispensasi',
        'nomor_dispensasi',
        'catatan',
        'draf',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'print' => 'boolean',
        'dispensasi' => 'boolean',
        'draf' => 'boolean',
        'nominal' => 'integer',
        'bayar' => 'integer',
        'jumlah' => 'integer',
        'kampus_id' => 'integer',
        'bipot_detail_id' => 'integer',
        'bipot_id' => 'integer',
        'urut' => 'integer',
        'created_by' => 'integer',
        'updated_by' => 'integer',
    ];

    public function bipot()
    {
        return $this->belongsTo(BiayaPotongan::class, 'bipot_id');
    }

    public static function boot()
    {
        parent::boot();

        static::creating(function ($model) {
            if(Auth::check()) {
                $model->created_by = Auth::id();
            }
        });

        static::updating(function ($model) {
            if(Auth::check()) {
                $model->updated_by = Auth::id();
            }
        });
    }
}
