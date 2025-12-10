<?php

namespace App\Models\KaPmb\SetupPmb;

use Illuminate\Database\Eloquent\Model;

class FormulirPmb extends Model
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

    public function scopeSearch()
    {
        return $this->when(request()->search, function ($query) {
            return $query->whereAny(['nama'], 'like', '%'.request()->search.'%');
        });
    }

    public function scopeActive()
    {
        return $this->where('status', 1);
    }
}
