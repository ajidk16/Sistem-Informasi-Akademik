<?php

namespace App\Models\MasterData\Matakuliah;

use App\Models\User;
use Illuminate\Database\Eloquent\Model;

class Matakuliah extends Model
{
    protected $table = 'm_matakuliah';

    protected $fillable = [
        // Basic Information
        'master_mk_id',
        'singkatan',

        // Foreign Keys - Relations
        'kurikulum_id',
        'jenis_mk_id',
        'jenis_pilihan_id',
        'jenis_kurikulum_id',
        'konsentrasi_id',
        'penanggung_jawab_id',

        // SKS Information
        'sks_tatap_muka',
        'sks_praktikum',
        'sks_praktek_lapangan',
        'sks_simulasi',
        'sks_total',

        // Academic Information
        'sesi',
        'jumlah_tatap_muka',
        'sks_tempuh',
        'sks_minimal',
        'ipk_minimal',

        // Boolean Fields
        'punya_responsi',
        'wajib',
        'praktek_kerja',
        'pengenalan_lapangan',
        'komprehensif',
        'kompetensi',
        'non_sks',
        'tugas_akhir',

        // Additional Information
        'keterangan',
        'status',

        // Audit Fields
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'sks_tempuh' => 'integer',
        'sks_minimal' => 'integer',
        'ipk_minimal' => 'integer',
    ];

    /**
     * Search scope for filtering data
     */
    public function scopeSearch()
    {
        return $this->when(request()->search, function ($query) {
            return $query->whereAny(['singkatan'], 'like', '%'.request()->search.'%');
        });
    }

    /**
     * Relationship to MasterMK
     */
    public function masterMk()
    {
        return $this->belongsTo(MasterMK::class, 'master_mk_id');
    }

    /**
     * Relationship to Kurikulum
     */
    public function kurikulum()
    {
        return $this->belongsTo(Kurikulum::class, 'kurikulum_id');
    }

    /**
     * Relationship to Jenis MK
     */
    public function jenisMk()
    {
        return $this->belongsTo(JenisMK::class, 'jenis_mk_id');
    }

    /**
     * Relationship to Jenis Pilihan
     */
    public function jenisPilihan()
    {
        return $this->belongsTo(PilihanWajib::class, 'jenis_pilihan_id');
    }

    /**
     * Relationship to Jenis Kurikulum
     */
    public function jenisKurikulum()
    {
        return $this->belongsTo(JenisKurikulum::class, 'jenis_kurikulum_id');
    }

    /**
     * Relationship to Konsentrasi
     */
    public function konsentrasi()
    {
        return $this->belongsTo(Konsentrasi::class, 'konsentrasi_id');
    }

    /**
     * Relationship to Penanggung Jawab
     */
    public function penanggungJawab()
    {
        return $this->belongsTo(User::class, 'penanggung_jawab_id');
    }

    /**
     * Relationship to Created By User
     */
    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    /**
     * Relationship to Updated By User
     */
    public function updater()
    {
        return $this->belongsTo(User::class, 'updated_by');
    }
}
