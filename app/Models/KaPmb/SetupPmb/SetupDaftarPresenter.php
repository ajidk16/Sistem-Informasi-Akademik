<?php

namespace App\Models\KaPmb\SetupPmb;

use App\Models\MasterData\Kampus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Facades\Auth;

class SetupDaftarPresenter extends Model
{
    use HasFactory, SoftDeletes;

    /**
     * The table associated with the model.
     */
    protected $table = 'm_setup_pmb_daftar_presenter';

    /**
     * The attributes that are mass assignable.
     */
    protected $fillable = [
        'kode',
        'nama',
        'status',
        'kampus_id',
        'created_by',
        'updated_by',
    ];

    /**
     * The attributes that should be cast.
     */
    protected $casts = [
        'status' => 'boolean',
        'kampus_id' => 'integer',
    ];

    /**
     * Get the kampus that owns the presenter.
     */
    public function kampus()
    {
        return $this->belongsTo(Kampus::class, 'kampus_id')->select(['id', 'nama', 'alamat', 'kota']);
    }

    /**
     * Scope untuk filter berdasarkan status.
     */
    public function scopeActive($query)
    {
        return $query->where('status', 0);
    }

    /**
     * Scope untuk filter berdasarkan kampus.
     */
    public function scopeByKampus($query, $kampusId)
    {
        return $query->where('kampus_id', $kampusId);
    }

    /**
     * Scope untuk pencarian.
     */
    public function scopeSearch($query, $search)
    {
        return $query->where(function ($q) use ($search) {
            $q->where('kode', 'like', "%{$search}%")
                ->orWhere('nama', 'like', "%{$search}%");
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
