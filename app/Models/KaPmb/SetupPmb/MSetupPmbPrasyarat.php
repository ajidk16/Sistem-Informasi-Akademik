<?php

namespace App\Models\KaPmb\SetupPmb;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class MSetupPmbPrasyarat extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'm_setup_pmb_prasyarat';

    protected $fillable = [
        'urutan',
        'nama',
        'status_ada_script',
        'script',
        'status',
        'keterangan',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'status_ada_script' => 'integer',
        'status' => 'integer',
    ];

    public function scopeSearch($query)
    {
        return $query->when(request()->search, function ($query) {
            return $query->where('nama', 'like', '%'.request()->search.'%');
        });
    }
}
