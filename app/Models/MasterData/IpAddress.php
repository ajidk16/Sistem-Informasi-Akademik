<?php

namespace App\Models\MasterData;

use Illuminate\Database\Eloquent\Model;

class IpAddress extends Model
{
    protected $table = 'ip_address';

    protected $guarded = [];

    protected $fillable = [
        'kode',
        'ip_address',
        'keterangan',
        'status',
        'created_by',
        'updated_by',
    ];

    public function scopeSearch()
    {
        return $this->when(request('search'), function ($search) {
            return $search->whereAny(['kode', 'ip_address', 'keterangan'], 'like', '%'.request('search').'%');
        });
    }
}
