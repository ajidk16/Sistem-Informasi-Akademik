<?php

namespace App\Models\MasterData\Referensi;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;

class LingkupKelas extends Model
{
    protected $table = 'm_lingkup_kelas';

    protected $fillable = [
        'nama',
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
