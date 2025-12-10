<?php

namespace App\Models\MasterData\Referensi;

use Illuminate\Database\Eloquent\Model;

class StatusMahasiswa extends Model
{
    protected $table = 'm_status_mahasiswa';

    protected $fillable = [
        'kode',
        'kampus_id',
        'nama',
        'nilai',
        'status_semester',
        'keluar',
        'status_kembali',
        'def',
        'lulus',
        'status',
        'created_by',
        'updated_by',
    ];

    public function scopeSearch()
    {
        return $this->when(request('search'), function ($search) {
            return $search->where('nama', 'like', '%'.request('search').'%');
        });
    }
}
