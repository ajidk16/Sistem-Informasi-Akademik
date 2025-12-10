<?php

namespace App\Models\MasterData\Referensi;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;

class Hari extends Model
{
    protected $table = 'm_hari';

    protected $fillable = [
        'nama',
        'nama_en',
        'status',
        'created_by',
        'updated_by',
    ];

    public static function boot()
    {
        parent::boot();

        static::creating(function ($model) {
            if (Auth::check()) {
                $model->setAttribute('created_by', Auth::id());
            }
        });

        static::updating(function ($model) {
            if (Auth::check()) {
                $model->setAttribute('updated_by', Auth::id());
            }
        });
    }
}
