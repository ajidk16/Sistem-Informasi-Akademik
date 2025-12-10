<?php

namespace App\Models\MasterData;

use Illuminate\Database\Eloquent\Model;

class Ruang extends Model
{
    protected $table = 'm_ruang';

    protected $fillable = [
        'kode',
        'nama',
        'kampus_id',
        'lantai',
        'untuk_kuliah',
        'kapasitas',
        'kapasitas_ujian',
        'jumlah_kolom_ujian',
        'usm',
        'keterangan',
        'status',
        'created_by',
        'updated_by',
    ];

    public function scopeSearch($query)
    {
        return $this->when(request()->search, function ($query) {
            return $query->whereAny(['kode', 'nama'], 'like', '%'.request()->search.'%');
        });
    }

    public function scopeActive($query)
    {
        return $this->where('status', 'aktif');
    }

    public function prodis()
    {
        return $this->belongsToMany(Prodi::class, 'm_prodi_ruang', 'ruang_id', 'prodi_id')->withTimestamps();
    }
}
