<?php

namespace App\Models\Baa;

use App\Models\MasterData\Kabaa\TahunAkademik;
use App\Models\MasterData\Mahasiswa\Mahasiswa;
use App\Models\MasterData\Referensi\StatusMahasiswa;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class MahasiswaProsesStatus extends Model
{
    use SoftDeletes;

    protected $table = 'm_mahasiswa_proses_status';

    protected $fillable = [
        'mahasiswa_dikti_id',
        'fakultas_id',
        'tanggal',
        'tahun_akademik_id',
        'sk',
        'sk_tanggal',
        'no_ijazah',
        'nin',
        'perihal',
        'mahasiswa_id',
        'status_mahasiswa_lama',
        'status_mahasiswa_id',
        'pejabat',
        'jabatan',
        'lampiran',
        'keterangan',
        'created_by',
        'updated_by',

    ];

    public function tahun_akademik()
    {
        return $this->belongsTo(TahunAkademik::class, 'tahun_akademik_id');
    }

    public function mahasiswa()
    {
        return $this->belongsTo(Mahasiswa::class, 'mahasiswa_id');
    }

    public function status_lama()
    {
        return $this->belongsTo(StatusMahasiswa::class, 'status_mahasiswa_lama');
    }

    public function status_baru()
    {
        return $this->belongsTo(StatusMahasiswa::class, 'status_mahasiswa_id');
    }
}
