<?php

namespace App\Models\MasterData\Referensi;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class JalurMasuk extends Model
{
    use softDeletes;
    protected $table = 'm_referensi_jalur_masuk';
    protected $fillable = [
        'name',
        'status',
        'created_by',
        'updated_by',
    ];
}
