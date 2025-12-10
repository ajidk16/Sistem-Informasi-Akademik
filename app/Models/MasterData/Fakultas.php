<?php

namespace App\Models\MasterData;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Fakultas extends Model
{
    protected $table = 'm_fakultas';

    protected $fillable = [
        'kode_fakultas',
        'nama_fakultas',
        'nama_institusi',
        'pejabat_fakultas',
        'nama_jabatan',
        'status',
        'kode_pt_id',
        'kode_pt',
        'created_by',
        'updated_by',
    ];

    public function prodi(): HasMany
    {
        return $this->hasMany(Prodi::class, 'fakultas_id');
    }

    public function scopeSearch()
    {
        return $this->when(request()->search, function ($query) {
            return $query->whereAny(['kode_fakultas', 'nama_fakultas'], 'like', '%'.request()->search.'%');
        });
    }

    public function scopeActive($query)
    {
         $user = auth()->user();

        if (!$user) {
            return $query->where('status', 'aktif'); // kosong kalau belum login
        }
        $fakultasId = $user->userFakultas->pluck('pivot.fakultas_id');
        return $query->where('status', 'aktif')
                    ->whereIn('id', $fakultasId);
    }
}
