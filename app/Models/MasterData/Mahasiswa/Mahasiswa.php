<?php

namespace App\Models\MasterData\Mahasiswa;

use App\Models\KaPmb\SetupPmb\SetupPmbStatusAwal;
use App\Models\MasterData\KaBaa\TahunAkademik;
use App\Models\MasterData\Kampus;
use App\Models\MasterData\Kelompok;
use App\Models\MasterData\Prodi;
use App\Models\MasterData\Program;
use App\Models\MasterData\Referensi\BiayaStudi;
use App\Models\MasterData\Referensi\M_Card;
use App\Models\MasterData\Referensi\StatusMahasiswa;
use App\Models\Pmb\BiodataRekening;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Mahasiswa extends Model
{
    use SoftDeletes;

    protected $table = 'm_mahasiswa';

    protected $appends = ['uuid'];

    protected $fillable = [
        'nim',
        'mahasiswa_dikit_id',
        'mahasiswa_reg_dikti_id',
        'ip_id',
        'user_id',
        'nim_sementara',
        'pmb_id',
        'nisn',
        'stt',
        'nps',
        'tahun_id',
        'fakultas_id',
        'bipot_id',
        'status_awal_id',
        'jalur_masuk_id',
        'jenis_pembiayaan_id',
        'status_mahasiswa_id',
        'status_kelompok_id',
        'biaya_studi_id',
        'program_id',
        'prodi_id',
        'kelas_id',
        'penasihat_akademik',
        'kurikulum_id',
        'ipk',
        'ips',
        'total_sks',
        'predikat',
        'tahun_ganti_status',
        'tahun_lulus',
        'no_transkip',
        'tanggal_sk_keluar',
        'sk_keluar',
        'tanggal_sk_masuk',
        'tanggal_ijazah',
        'no_ijazah',
        'nin',
        'rnd_ijazah',
        'rnd_ras',
        'matri_id',
        'kampus_id',
        'foto',
        'nama',
        'nama_panggilan',
        'biodata_id',
        'created_by',
        'updated_by',
    ];

    public function getUuidAttribute()
    {
        return encode($this->nim);
    }

    public function scopeSearch()
    {
        return $this->when(request('search'), function ($search) {
            return $search->whereAny(['nim', 'nama'], 'like', '%' . request('search') . '%');
        });
    }

    public function kampus()
    {
        return $this->belongsTo(Kampus::class, 'kampus_id', 'id');
    }

    public function biodata()
    {
        return $this->belongsTo(Biodata::class, 'biodata_id', 'id');
    }

    public function prodi()
    {
        return $this->belongsTo(Prodi::class, 'prodi_id', 'id');
    }

    public function program()
    {
        return $this->belongsTo(Program::class, 'program_id', 'id');
    }

    public function status_mahasiswa()
    {
        return $this->belongsTo(StatusMahasiswa::class, 'status_mahasiswa_id', 'id');
    }

    public function status_awal()
    {
        return $this->belongSto(SetupPmbStatusAwal::class, 'status_awal_id', 'id');
    }

    public function status_kelompok()
    {
        return $this->belongsTo(Kelompok::class, 'status_kelompok_id', 'id');
    }

    public function tahun_akademik()
    {
        return $this->belongsTo(TahunAkademik::class, 'tahun_id', 'id');
    }

    public function biodataRekening()
    {
        return $this->hasOne(BiodataRekening::class, 'biodata_id', 'biodata_id');
    }

    public function card()
    {
        return $this->belongsTo(M_Card::class, 'nim', 'nim');
    }

    public function biayaStudi()
    {
        return $this->belongsTo(BiayaStudi::class, 'biaya_studi_id', 'id');
    }

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id', 'id');
    }
}
