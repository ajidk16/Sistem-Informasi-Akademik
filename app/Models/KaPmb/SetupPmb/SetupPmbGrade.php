<?php

namespace App\Models\KaPmb\SetupPmb;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Facades\Auth;

class SetupPmbGrade extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'm_setup_pmb_grade';

    protected $fillable = [
        'kode',
        'grade',
        'nilai_ujian_minimum',
        'nilai_ujian_maximum',
        'catatan',
        'status',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'nilai_ujian_minimum' => 'float',
        'nilai_ujian_maximum' => 'float',
        'status' => 'boolean',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    public function scopeSearch($query)
    {
        return $query->when(request()->search, function ($query) {
            return $query->where('kode', 'like', '%'.request()->search.'%')
                ->orWhere('grade', 'like', '%'.request()->search.'%');
        });
    }

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($model) {
            if (Auth::check()) {
                $model->created_by = Auth::id();
                $model->updated_by = Auth::id();
            }
        });

        static::updating(function ($model) {
            if (Auth::check()) {
                $model->updated_by = Auth::id();
            }
        });
    }
}
