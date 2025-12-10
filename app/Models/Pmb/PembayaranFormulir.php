<?php

namespace App\Models\Pmb;

use Illuminate\Database\Eloquent\Model;

class PembayaranFormulir extends Model
{
    protected $table = 'm_setup_formulir_pmb';

    protected $fillable = [
        'nama',
        'jumlah_pilihan',
        'harga',
        'usm',
        'wawancara',
        'prasyarat',
        'gelombang_id',
        'program_id',
        'jenjang_id',
        'syarat',
        'keterangan',
        'status',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'syarat' => 'array',
        'usm' => 'boolean',
        'wawancara' => 'boolean',
        'prasyarat' => 'boolean',
        'status' => 'boolean',
    ];

    public function scopeSearch($query)
    {
        return $query->when(request()->search, function ($query) {
            return $query->where('nama', 'like', '%'.request()->search.'%');
        });
    }

    public function formulir()
    {
        return $this->hasMany(FormulirPmb::class, 'setup_pmb_formulir_id', 'id');
    }

    // Hitung jumlah terjual (sudah terpakai)
    public function jumlahTerjual()
    {
        // todo: implementasi logika untuk menghitung jumlah terjual berdasarakan status pembayaran jika perlu.
        return $this->formulir()->count(); // asumsi semua data yg masuk dianggap sudah dipakai/dijual
    }
}
