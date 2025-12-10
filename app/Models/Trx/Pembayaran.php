<?php

namespace App\Models\Trx;

use App\Models\MasterData\Mahasiswa\Biodata;
use App\Models\MasterData\Rekening;
use App\Models\Pmb\FormulirPmb;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Pembayaran extends Model
{
    use SoftDeletes;

    protected $table = 'trx_pembayaran';

    protected $fillable = [
        'no_trx',
        'formulir_pmb_id',
        'kampus_id',
        'tahun_id',
        'rekening_id',
        'mahasiswa_id',
        'pmb_id',
        'file',
        'tanggal',
        'jumlah',
        'status',
        'keterangan',
        'print',
        'created_by',
        'updated_by',
        'snap_token',
        'metode_pembayaran',
    ];


    public function detailPembayaran()
    {
        return $this->belongsTo(PembayaranDetail::class, 'id', 'trx_pembayaran_id');
    }

    public function rekening()
    {
        return $this->belongsTo(Rekening::class, 'rekening_id', 'id');
    }

    public function pmb_formulir()
    {
        return $this->belongsTo(FormulirPmb::class, 'pmb_id', 'id');
    }
}
