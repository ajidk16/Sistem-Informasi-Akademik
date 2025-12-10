<?php

namespace App\Models\MasterData\Referensi;

use App\Models\MasterData\Mahasiswa\Mahasiswa;
use Illuminate\Database\Eloquent\Model;

class M_Card extends Model
{
    protected $table = 'm_card';

    protected $fillable = [
        'nim',
        'fakultas_id',
        'cetak_kartu',
        'terima',
        'tanggal_cetak',
        'tanggal_terima',
        'created_by',
    ];

    public function mahasiswa()
    {
        return $this->belongsTo(Mahasiswa::class, 'nim', 'nim');
    }
}
