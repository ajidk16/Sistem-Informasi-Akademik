<?php

namespace App\Models\MasterData\Biaya;

use App\Models\MasterData\Rekening;
use Illuminate\Database\Eloquent\Model;

class BiayaPotongan extends Model
{
    protected $table = 'm_biaya_potongan';

    protected $fillable = [
        'urutan',
        'nama',
        'm_rekening_id',
        'jenis_transaksi',
        'baris',
        'tampilkan_detail',
        'denda',
        'jumlah_default',
        'besar_default',
        'potong_beasiswa',
        'penambahan_bipot',
        'status',
        'keterangan',
        'created_by',
        'updated_by',
    ];

    public function rekening()
    {
        return $this->belongsTo(Rekening::class, 'm_rekening_id');
    }

    public function scopeSearch($query)
    {
        return $query->when(request('search'), function ($q) {
            return $q->where('nama', 'like', '%'.request('search').'%');
        });
    }
}
