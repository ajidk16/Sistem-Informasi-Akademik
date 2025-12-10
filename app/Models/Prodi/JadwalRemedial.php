<?php

namespace App\Models\Prodi;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use App\Models\MasterData\KaBaa\TahunAkademik;
use App\Models\MasterData\Kampus;
use App\Models\MasterData\Fakultas;
use App\Models\MasterData\Prodi;
use App\Models\MasterData\Program;
use App\Models\MasterData\Kurikulum;
use App\Models\Baa\Kelas;
use App\Models\MasterData\Matakuliah\Matakuliah;
use App\Models\MasterData\Referensi\Hari;
use App\Models\User;
use App\Models\MasterData\LingkupKelas;
use App\Models\MasterData\ModeKuliah;

class JadwalRemedial extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'trx_jadwal_remedial';

    protected $fillable = [
        'tahun_akademik_id',
        'fakultas_id',
        'kampus_id',
        'prodi_id',
        'program_id',
        'kurikulum_id',
        'kelas_id',
        'mk_id',
        'hari_id',
        'dosen_id',
        'lingkup_kelas_id',
        'mode_kuliah_id',
        'mk_kode',
        'nama',
        'sks',
        'sks_asli',
        'tanggal_mulai',
        'tanggal_selesai',
        'presensi',
        'ujian',
        'final',
        'gagal',
        'catatan_gagal',
        'nilai_gagal',
        'jumlah_mahasiswa',
        'kapasitas',
        'rencana_kehadiran',
        'kehadiran',
        'kehadiran_min',
        'kehadiran_max',
        'harga_standar',
        'harga_khusus',
        'ada_biaya',
        'biaya',
        'nama_biaya',
        'keterangan',
        'status',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'tanggal_mulai' => 'date',
        'tanggal_selesai' => 'date',
        'ada_biaya' => 'boolean',
        'status' => 'boolean',
        'final' => 'boolean',
        'gagal' => 'boolean',
        'biaya' => 'decimal:2',
        'presensi' => 'integer',
        'ujian' => 'integer',
        'sks' => 'integer',
        'sks_asli' => 'integer',
        'nilai_gagal' => 'integer',
        'jumlah_mahasiswa' => 'integer',
        'kapasitas' => 'integer',
        'rencana_kehadiran' => 'integer',
        'kehadiran' => 'integer',
        'kehadiran_min' => 'integer',
        'kehadiran_max' => 'integer',
        'harga_standar' => 'integer',
        'harga_khusus' => 'integer',
        'created_by' => 'integer',
        'updated_by' => 'integer',
    ];

    // Relationships
    public function tahunAkademik(): BelongsTo
    {
        return $this->belongsTo(TahunAkademik::class, 'tahun_akademik_id');
    }

    public function fakultas(): BelongsTo
    {
        return $this->belongsTo(Fakultas::class, 'fakultas_id');
    }

    public function kampus(): BelongsTo
    {
        return $this->belongsTo(Kampus::class, 'kampus_id');
    }

    public function prodi(): BelongsTo
    {
        return $this->belongsTo(Prodi::class, 'prodi_id');
    }

    public function program(): BelongsTo
    {
        return $this->belongsTo(Program::class, 'program_id');
    }

    public function kurikulum(): BelongsTo
    {
        return $this->belongsTo(Kurikulum::class, 'kurikulum_id');
    }

    public function kelas(): BelongsTo
    {
        return $this->belongsTo(Kelas::class, 'kelas_id');
    }

    public function matakuliah(): BelongsTo
    {
        return $this->belongsTo(Matakuliah::class, 'mk_id');
    }

    public function hari(): BelongsTo
    {
        return $this->belongsTo(Hari::class, 'hari_id');
    }

    public function dosen(): BelongsTo
    {
        return $this->belongsTo(User::class, 'dosen_id');
    }

    public function lingkupKelas(): BelongsTo
    {
        return $this->belongsTo(LingkupKelas::class, 'lingkup_kelas_id');
    }

    public function modeKuliah(): BelongsTo
    {
        return $this->belongsTo(ModeKuliah::class, 'mode_kuliah_id');
    }

    public function createdBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function updatedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'updated_by');
    }

    public function details(): HasMany
    {
        return $this->hasMany(JadwalRemedialDetail::class, 'jadwal_remedial_id');
    }
}
