<?php

namespace App\Models\Pmb;

use Illuminate\Database\Eloquent\Model;

class Transaksi extends Model
{
    protected $table = 'trx_transaksi';

    protected $fillable = [
        'code',
        'formulir_pmb_id',
        'jenis',
        'user_id',
        'username',
        'tanggal',
        'status',
        'created_by',
        'updated_by',
    ];

    public function formulir()
    {
        return $this->belongsTo(FormulirPmb::class, 'formulir_pmb_id', 'id');
    }
}
