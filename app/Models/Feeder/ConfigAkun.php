<?php

namespace App\Models\Feeder;

use Illuminate\Database\Eloquent\Model;

class ConfigAkun extends Model
{
    protected $table = 'm_feeder_config_akun';
    protected $fillable = [
        'fakultas_id',
        'username',
        'password',
        'url',
        'port',
        'live',
        'created_by',
        'updated_by'
    ];

    public function scopeSearch()
    {
        return $this->when(request()->search, function ($query) {
            return $query->whereAny(['username', 'url'], 'like', '%'.request()->search.'%');
        });
    }
}
