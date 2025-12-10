<?php

namespace App\Models\MasterData;

use Illuminate\Database\Eloquent\Model;

class Rekening extends Model
{
    protected $table = 'm_rekening';

    protected $guarded = [];

    protected $fillable = [
        'nama_rekening',
        'nomor_rekening',
        'kode',
        'bank',
        'cabang',
        'kampus_id',
        'status',
        'created_by',
        'updated_by',
    ];

    public function kampus()
    {
        return $this->belongsTo(Kampus::class, 'kampus_id');
    }

    public function scopeSearch($query)
    {
        return $this->when(request()->search, function ($query) {
            return $query->whereAny(['kode_rekening', 'nama_rekening'], 'like', '%'.request()->search.'%');
        });
    }
}
