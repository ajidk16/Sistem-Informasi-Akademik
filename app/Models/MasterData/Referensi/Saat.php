<?php

namespace App\Models\MasterData\Referensi;

use Illuminate\Database\Eloquent\Model;

class Saat extends Model
{
    protected $table = 'm_saat';

    protected $fillable = ['nama', 'created_by', 'updated_by'];

    public function scopeSearch($query, $search = null)
    {
        if ($search) {
            $query->where('nama', 'like', '%'.$search.'%');
        }

        return $query;
    }
}
