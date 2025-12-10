<?php

namespace App\Models\Baa;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Wisuda extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'm_wisuda';

    protected $fillable = [
        'fakultas_id',
        'tahun_akademik_id',
        'sk_wisudawan',
        'nama',
        'keterangan',
        'tanggal_mulai',
        'tanggal_selesai',
        'tanggal_wisuda',
        'tanggal_mulai_koreksi',
        'tanggal_selesai_koreksi',
        'tanggal_mulai_serah',
        'tanggal_selesai_serah',
        'tanggal_terbit',
        'file',
        'jumlah',
        'no_universitas',
        'no_fakultas',
        'no_prodi',
        'tahun_s1',
        'tahun_d3',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'tanggal_mulai' => 'date',
        'tanggal_selesai' => 'date',
        'tanggal_wisuda' => 'date',
        'tanggal_mulai_koreksi' => 'date',
        'tanggal_selesai_koreksi' => 'date',
        'tanggal_mulai_serah' => 'date',
        'tanggal_selesai_serah' => 'date',
        'tanggal_terbit' => 'date',
    ];

    public function createdBy()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function updatedBy()
    {
        return $this->belongsTo(User::class, 'updated_by');
    }
}
