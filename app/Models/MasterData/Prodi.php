<?php

namespace App\Models\MasterData;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Prodi extends Model
{
    protected $table = 'm_prodi';

    protected $fillable = [
        'kode_prodi',
        'nama_prodi',
        'fakultas_id',
        'nama_inggris',
        'jenjang',
        'gelar',
        'format_nim',
        'format_ijazah',
        'file_ijazah',
        'format_sk',
        'format_no_surat_jurusan',
        'gunakan_nim_sementara',
        'dapat_pindah_ke_prodi',
        'nama_sesi',
        'cek_prasyarat',
        'total_sks_lulus',
        'default_sks',
        'default_jumlah_kehadiran',
        'kode_prodi_dikti',
        'id_prodi_dikti',
        'pajak_honor_dosen',
        'tidak_aktif',
        'nama_pejabat',
        'nama_jabatan',
        'normal_studi',
        'batas_studi',
        'jml_sesi_tahun',
        'no_sk_dikti',
        'tanggal_sk_dikti',
        'no_sk_ban',
        'tanggal_sk_ban',
        'akreditasi',
        'status',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'gunakan_nim_sementara' => 'boolean',
        'dapat_pindah_ke_prodi' => 'boolean',
        'cek_prasyarat' => 'boolean',
        'tidak_aktif' => 'boolean',
        'tanggal_sk_dikti' => 'date',
        'tanggal_sk_ban' => 'date',
    ];

    public function getDapatPindahKeProdiAttribute($value)
    {
        if (! empty($value) && strpos($value, '.') !== false) {
            return explode('.', $value); // Jika ada titik, pisahkan
        }

        // Jika tidak ada titik, pastikan tetap jadi array
        return [$value];

        return [];
    }

    public function fakultas(): BelongsTo
    {
        return $this->belongsTo(Fakultas::class, 'fakultas_id');
    }

    public function ruang()
    {
        return $this->belongsToMany(Ruang::class, 'm_prodi_ruang', 'prodi_id', 'ruang_id');
    }

    public function scopeSearch($query)
    {
        return $this->when(request()->search, function ($query) {
            return $query->whereAny(['nama_prodi', 'kode_prodi'], 'like', '%'.request()->search.'%');
        });
    }

    // public function scopeActive($query)
    // {
    //     return $this->where('status', 'aktif')->whereIn('id',auth()->user()->userProdi->pluck('pivot.prodi_id')->toArray());
    // }
    public function scopeActive($query)
    {
        $user = auth()->user();

        if (!$user) {
            return $query->where('status', 'aktif'); // kosong kalau belum login
        }

        $prodiIds = $user->userProdi->pluck('pivot.prodi_id');

        return $query->where('status', 'aktif')
                    ->whereIn('id', $prodiIds);
    }
}
