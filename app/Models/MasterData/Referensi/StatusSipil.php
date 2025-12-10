<?php

namespace App\Models\MasterData\Referensi;

use Illuminate\Database\Eloquent\Model;

class StatusSipil extends Model
{
    protected $table = 'm_status_sipil';

    protected $fillable = [
        'name',
        'kode',
    ];
}
