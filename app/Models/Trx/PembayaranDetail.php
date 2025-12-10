<?php

namespace App\Models\Trx;

use App\Models\MasterData\Biaya\BiayaPotonganMahasiswa;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class PembayaranDetail extends Model
{
    use SoftDeletes;

    protected $table = 'trx_pembayaran_details';

    protected $fillable = [
        'trx_pembayaran_id',
        'bipot_mahasiswa_id',
        'bipot_id',
        'jumlah',
        'tambahan_nama',
        'catatan',
        'status',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'trx_pembayaran_id' => 'integer',
        'bipot_mahasiswa_id' => 'integer',
        'bipot_id' => 'integer',
        'jumlah' => 'integer',
        'status' => 'integer',
        'created_by' => 'integer',
        'updated_by' => 'integer',
    ];

    public function bipot_mahasiswa()
    {
        return $this->belongsTo(BiayaPotonganMahasiswa::class, 'bipot_mahasiswa_id', 'id');
    }

    public function pembayaran()
    {
        return $this->belongsTo(Pembayaran::class, 'trx_pembayaran_id', 'id');
    }
}
