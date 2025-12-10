<?php

namespace App\Models\MasterData\KaBaa;

use App\Models\MasterData\Prodi;
use App\Models\MasterData\Program;
use Illuminate\Database\Eloquent\Model;

class TahunAkademik extends Model
{
    protected $table = 'm_tahun_akademik';

    protected $fillable = [
        'prodi_id',
        'program_id',
        'tahun',
        'nama_tahun_akademik',
        'semester',
        'waktu_krs_mulai',
        'waktu_krs_selesai',
        'krs_online_mulai',
        'krs_online_selesai',
        'waktu_ubah_krs_mulai',
        'waktu_ubah_krs_selesai',
        'waktu_kuliah_mulai',
        'waktu_kuliah_selesai',
        'waktu_bayar_mulai',
        'waktu_bayar_selesai',
        'waktu_uts_mulai',
        'waktu_uts_selesai',
        'waktu_uas_mulai',
        'waktu_uas_selesai',
        'set_cuti',
        'tanggal_nilai',
        'catatan',
        'termasuk_semester_pendek',
        'ada_bipot',
        'ada_calon_mahasiswa',
        'status', // Aktif? (1=Ya, 0=Tidak)
        'created_by', // ID Pengguna yang membuat
        'updated_by', // ID Pengguna yang mengubah
    ];

    public function prodi()
    {
        return $this->belongsTo(Prodi::class, 'prodi_id');
    }

    public function program()
    {
        return $this->belongsTo(Program::class, 'program_id');
    }

    public function scopeSearch($query)
    {
        return $this->when(request()->search, function ($query) {
            return $query->whereAny(['tahun', 'nama_tahun_akademik'], 'like', '%'.request()->search.'%');
        });
    }

    public function scopeActive($query)
    {
        return $query->where('status', true);
    }
}
