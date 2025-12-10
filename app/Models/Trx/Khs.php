<?php

namespace App\Models\Trx;

use App\Models\MasterData\KaBaa\TahunAkademik;
use App\Models\MasterData\Mahasiswa\Mahasiswa;
use App\Models\MasterData\Prodi;
use App\Models\MasterData\Program;
use App\Models\MasterData\Referensi\StatusMahasiswa;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Khs extends Model
{
    use SoftDeletes;

    protected $table = 'trx_khs';

    protected $fillable = [
        'tahun_akademik_id',
        'fakultas_id',
        'program_id',
        'prodi_id',
        'mahasiswa_id',
        'status_mahasiswa_id',
        'status_kelompok_id',
        'sesi',
        'maxsks',
        'sks',
        'sks_setara',
        'jumlah_sks',
        'total_sks',
        'jumlah_mk',
        'jumlah_mk_setara',
        'jumlah_mk_semester',
        'total_mk',
        'ips',
        'ipk',
        'bipot_id',
        'biaya',
        'potongan',
        'bayar',
        'tarik',
        'jumlah_lain',
        'cetak_krs',
        'cetak',
        'cetak_uts',
        'cetak_uas',
        'keterangan',
        'created_by',
        'updated_by',
    ];

    public function mahasiswa()
    {
        return $this->belongsTo(Mahasiswa::class, 'mahasiswa_id');
    }

    public function status()
    {
        return $this->belongsTo(StatusMahasiswa::class, 'status_mahasiswa_id');
    }

    public function prodi()
    {
        return $this->belongsTo(Prodi::class, 'prodi_id');
    }

    public function program()
    {
        return $this->belongsTo(Program::class, 'program_id');
    }

    public function krs()
    {
        return $this->hasMany(Krs::class, 'khs_id');
    }

    public function tahunAkademik()
    {
        return $this->belongsTo(TahunAkademik::class, 'tahun_akademik_id');
    }
}
