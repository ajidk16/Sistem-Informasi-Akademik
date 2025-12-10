<?php

namespace App\Models\MasterData\Referensi;

use Illuminate\Database\Eloquent\Model;

class JurusanSekolah extends Model
{
    protected $table = 'm_referensi_jurusan_sekolah';

    protected $fillable = [
        'kode',
        'nama',
        'bidang_keahlian',
        'program_studi',
        'kompetensi',
        'status',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'status' => 'boolean',
    ];

    public function scopeSearch($query)
    {
        return $query->whereAny(['nama', 'bidang_keahlian'], 'like', '%'.request()->search.'%');
    }
}
