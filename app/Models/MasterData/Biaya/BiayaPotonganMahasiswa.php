<?php

namespace App\Models\MasterData\Biaya;

use App\Models\MasterData\KaBaa\TahunAkademik;
use App\Models\MasterData\Prodi;
use App\Models\MasterData\Program;
use Illuminate\Database\Eloquent\Model;

class BiayaPotonganMahasiswa extends Model
{
    protected $table = 'm_biaya_potongan_mahasiswa';

    protected $fillable = [
        'kode_tahun',
        'kode_sk',
        'nama',
        'catatan',
        'default',
        'bipot',
        'batas_konfirmasi_bayar',
        'batas_bayar_uts',
        'batas_bayar_uts_nominal',
        'batas_bayar_uas',
        'batas_bayar_uas_nominal',
        'status',
        'prodi_id',
        'program_id',
        'created_by',
        'updated_by',
    ];

    public function scopeSearch()
    {
        return $this->when(request('search'), function ($search) {
            return $search->whereAny(['kode_tahun', 'kode_sk', 'nama'], 'like', '%'.request('search').'%');
        });
    }

    /**
     * Relasi ke tabel m_prodi
     */
    public function prodi()
    {
        return $this->belongsTo(Prodi::class, 'prodi_id');
    }

    /**
     * Relasi ke tabel m_program
     */
    public function program()
    {
        return $this->belongsTo(Program::class, 'program_id');
    }

    public function tahun_akademik()
    {
        return $this->belongsTo(TahunAkademik::class, 'kode_tahun', 'id')->withDefault([
            'tahun' => 'tahun akademik tidak ditemukan',
        ]);
    }
}
