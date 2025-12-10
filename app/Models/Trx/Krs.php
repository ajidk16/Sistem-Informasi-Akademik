<?php

namespace App\Models\Trx;

use App\Models\MasterData\Mahasiswa\Mahasiswa;
use App\Models\MasterData\Matakuliah\Matakuliah;
use App\Models\Prodi\JadwalKuliah;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class Krs extends Model
{
    use SoftDeletes;

    protected $table = 'trx_krs';

    protected $appends = ['uuid'];

    protected $fillable = [
        'khs_id',
        'mahasiswa_id',
        'tahun_akademik_id',
        'sp',
        'mk_id',
        'mk_kode',
        'mk_nama',
        'sks',
        'non_sks',
        'dosen_id',
        'jadwal_id',
        'harga_standar',
        'harga',
        'bayar',
        'tugas_1',
        'tugas_2',
        'tugas_3',
        'tugas_4',
        'tugas_5',
        'presensi',
        'jumlah_presensi',
        'uts',
        'uas',
        'responsi',
        'nilai_akhir',
        'grade_nilai',
        'bobot_nilai',
        'nomor_sertifikat',
        'cetak_sertifikat',
        'status_krs_id',
        'tinggi',
        'transkrip_dikti',
        'final',
        'setara',
        'mbkm',
        'catatan',
        'sedang_remedial',
        'sedang_her',
        'sah',
        'koreksi',
        'created_by',
        'updated_by',
    ];

    public function getUuidAttribute(): string
    {
        return encode($this->id);
    }

    public function presensiMahasiswa()
    {
        return $this->belongsTo(PresensiMahasiswa::class, 'id', 'krs_id');
    }

    protected function casts(): array
    {
        return [
            'khs_id' => 'integer',
            'mahasiswa_id' => 'integer',
            'tahun_akademik_id' => 'integer',
            'sp' => 'integer',
            'mk_id' => 'integer',
            'sks' => 'integer',
            'non_sks' => 'integer',
            'dosen_id' => 'integer',
            'harga_standar' => 'integer',
            'harga' => 'integer',
            'bayar' => 'integer',
            'tugas_1' => 'integer',
            'tugas_2' => 'integer',
            'tugas_3' => 'integer',
            'tugas_4' => 'integer',
            'tugas_5' => 'integer',
            'presensi' => 'integer',
            'jumlah_presensi' => 'integer',
            'uts' => 'integer',
            'uas' => 'integer',
            'responsi' => 'integer',
            'nilai_akhir' => 'float',
            'bobot_nilai' => 'float',
            'cetak_sertifikat' => 'integer',
            'status_krs_id' => 'integer',
            'tinggi' => 'integer',
            'transkrip_dikti' => 'integer',
            'final' => 'integer',
            'setara' => 'integer',
            'mbkm' => 'integer',
            'sedang_remedial' => 'integer',
            'sedang_her' => 'integer',
            'sah' => 'integer',
            'koreksi' => 'integer',
            'created_by' => 'integer',
            'updated_by' => 'integer',
        ];
    }

    public function khs(): BelongsTo
    {
        return $this->belongsTo(Khs::class, 'khs_id');
    }

    public function mahasiswa(): BelongsTo
    {
        return $this->belongsTo(Mahasiswa::class, 'mahasiswa_id');
    }

    public function createdBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function updatedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'updated_by');
    }

    // Relasi tambahan agar sesuai dengan controller
    public function dosen(): BelongsTo
    {
        return $this->belongsTo(User::class, 'dosen_id');
    }

    public function mk(): BelongsTo
    {
        return $this->belongsTo(Matakuliah::class, 'mk_id');
    }

    public function jadwal(): BelongsTo
    {
        // KRS tidak memiliki jadwal_id, gunakan mk_id -> matakuliah_id sebagai ownerKey
        return $this->belongsTo(JadwalKuliah::class, 'jadwal_id');
    }
}
