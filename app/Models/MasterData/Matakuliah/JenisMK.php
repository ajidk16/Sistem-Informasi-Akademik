<?php

namespace App\Models\MasterData\Matakuliah;

use App\Models\MasterData\Prodi;
use Illuminate\Database\Eloquent\Model;

class JenisMK extends Model
{
    protected $table = 'm_jenis_mk';

    protected $fillable = [
        'urutan',
        'singkatan',
        'nama',
        'nama_inggris',
        'prodi_id',
        'status',
        'created_by',
        'updated_by',
    ];

    public function prodi()
    {
        return $this->belongsTo(Prodi::class, 'prodi_id');
    }

    public function scopeActive($query)
    {
        return $query->where('status', true);
    }

    public function scopeSearch()
    {
        return $this->when(request()->search, function ($query) {
            return $query->whereAny(['singkatan', 'nama'], 'like', '%'.request()->search.'%');
        });
    }
}
