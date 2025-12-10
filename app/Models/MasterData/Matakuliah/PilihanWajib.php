<?php

namespace App\Models\MasterData\Matakuliah;

use Illuminate\Database\Eloquent\Model;

class PilihanWajib extends Model
{
    protected $table = 'm_pilihan_wajib';

    protected $fillable = [
        'kode',
        'nama',
        'status_tugas_akhir',
        'status',
        'created_by',
        'updated_by',
    ];

    public function scopeSearch()
    {
        return $this->when(request()->search, function ($query) {
            return $query->whereAny(['kode', 'nama'], 'like', '%'.request()->search.'%');
        });
    }

    public function scopeActive()
    {
        return $this->where('status', 1);
    }
}
