<?php

namespace App\Models\MasterData\Matakuliah;

use App\Models\MasterData\Prodi;
use Illuminate\Database\Eloquent\Model;

class JenisKurikulum extends Model
{
    protected $table = 'm_jenis_kurikulum';

    protected $fillable = [
        'kode',
        'nama',
        'prodi_id',
        'status',
        'created_by',
        'updated_by',
    ];

    public function scopeActive($query)
    {
        return $query->where('status', true);
    }

    public function scopeSearch()
    {
        return $this->when(request()->search, function ($query) {
            return $query->whereAny(['kode', 'nama'], 'like', '%'.request()->search.'%');
        });
    }

    public function prodi()
    {
        return $this->belongsTo(Prodi::class, 'prodi_id');
    }
}
