<?php

namespace App\Models\Prodi;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;
use App\Models\MasterData\Mahasiswa\Mahasiswa;
use App\Models\User;
use Illuminate\Database\Eloquent\Casts\Attribute;

class JadwalRemedialDetail extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'trx_jadwal_remedial_details';

    protected $fillable = [
        'jadwal_remedial_id',
        'tanggal',
        'jam_mulai',
        'jam_selesai',
        'ruang_id',
        'keterangan',
        'created_by',
        'updated_by',
    ];

    protected function jamMulai(): Attribute
    {
        return Attribute::make(
            get: fn ($value) => $value ? \Carbon\Carbon::parse($value)->format('H:i') : '',
            set: fn ($value) => $value ? \Carbon\Carbon::parse($value)->format('H:i') : null,
        );
    }

     protected function jamSelesai(): Attribute
    {
        return Attribute::make(
            get: fn ($value) => $value ? \Carbon\Carbon::parse($value)->format('H:i') : '',
            set: fn ($value) => $value ? \Carbon\Carbon::parse($value)->format('H:i') : null,
        );
    }

    // Relationships
    public function jadwalRemedial(): BelongsTo
    {
        return $this->belongsTo(JadwalRemedial::class, 'jadwal_remedial_id');
    }


}
