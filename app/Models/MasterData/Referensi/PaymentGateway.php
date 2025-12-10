<?php

namespace App\Models\MasterData\Referensi;

use Illuminate\Database\Eloquent\Model;

class PaymentGateway extends Model
{
    protected $table = 'm_payment_gateway';

    protected $fillable = [
        'name',
        'kode',
        'type',
        'url',
        'merchant_id',
        'server_key',
        'client_key',
        'keterangan',
        'kampus_id',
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
}
