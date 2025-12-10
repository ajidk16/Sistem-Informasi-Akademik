<?php

namespace App\Models\MasterData;

use App\Models\KaPmb\SetupPmb\SetupDaftarPresenter as SetupPmbSetupDaftarPresenter;
use Illuminate\Database\Eloquent\Model;

class Kampus extends Model
{
    protected $table = 'm_kampus';

    protected $fillable = [
        'kode',
        'nama',
        'alamat',
        'kota',
        'phone',
        'fax',
        'email',
        'website',
        'status',
        'created_by',
        'updated_by',
    ];

    public function scopeSearch($query)
    {
        return $this->when(request()->search, function ($query) {
            return $query->whereAny(['kode', 'nama'], 'like', '%'.request()->search.'%');
        });
    }

    public function scopeActive($query)
    {
        $user = auth()->user();

        if (!$user) {
            return $query->where('status', 'aktif'); // kosong kalau belum login
        }

        $kampusId = $user->userKampus->pluck('pivot.kampus_id');
        return $query->where('status', 'aktif')
                ->whereIn('id', $kampusId);
    }

    public function daftarPresenter()
    {
        return $this->hasMany(SetupPmbSetupDaftarPresenter::class, 'presenter_id');
    }
}
