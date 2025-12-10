<?php

namespace App\Models\KaPmb\SetupPmb;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Facades\Auth;

class SetupPmbStatusAwal extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'm_setup_pmb_status_awal';

    protected $fillable = [
        'kode',
        'nama',
        'catatan',
        'status',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'status' => 'boolean',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    public function scopeSearch($query)
    {
        return $query->when(request()->search, function ($query) {
            return $query->where('nama', 'like', '%'.request()->search.'%');
        });
    }

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($model) {
            if (Auth::check()) {
                // Menggunakan Auth::id() -> menghasilkan integer (angka)
                $model->created_by = Auth::id();
                $model->updated_by = Auth::id();
            }
        });

        static::updating(function ($model) {
            if (Auth::check()) {
                // Menggunakan Auth::id() -> menghasilkan integer (angka)
                $model->updated_by = Auth::id();
            }
        });
    }
}
