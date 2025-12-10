<?php

namespace App\Models\Prodi;

use App\Models\Baa\Kelas;
use App\Models\MasterData\KaBaa\TahunAkademik;
use App\Models\MasterData\Matakuliah\Matakuliah;
use App\Models\MasterData\Prodi;
use App\Models\MasterData\Program;
use App\Models\MasterData\Referensi\Hari;
use App\Models\MasterData\Ruang;
use App\Models\Trx\Krs;
use App\Models\User;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;

class JadwalKuliah extends Model
{
    protected $table = 'm_jadwal_kuliah';

    protected $appends = ['uuid', 'total', 'nama_hari'];

    protected $fillable = [
        'fakultas_id',
        'tahun_akademik_id',
        'kurikulum_id',
        'prodi_id',
        'program_id',
        'kampus_id',
        'kelas_id',
        'lingkup_kelas_id',
        'mode_kuliah_id',
        'matakuliah_id',
        'jenis_jadwal_id',
        'ruang_id',
        'dosen_id',
        'hari_id',
        'kapasitas',
        'mk_kode',
        'nama',
        'jam_mulai',
        'jam_selesai',
        'tanggal_mulai',
        'tanggal_selesai',
        'tanggal_uts_mulai',
        'tanggal_uts_selesai',
        'tanggal_uas_mulai',
        'tanggal_uas_selesai',
        'sks',
        'rencana_kehadiran',
        'kehadiran',
        'kehadiran_min',
        'kehadiran_max',
        'jumlah_mahasiswa',
        'biaya_khusus',
        'biaya',
        'nama_biaya',
        'final_dosen',
        'ada_response',
        'tampilkan_jadwal',
        'final',
        'remedial_her',
        'nonaktif_jadwal',
        'status',
    ];

    protected $hidden = [
        'created_at',
        'updated_at',
        'deleted_at',
    ];

    public function getUuidAttribute()
    {
        return encode($this->id);
    }

    public function getNamaHariAttribute()
    {
        return $this->hari ? $this->hari->nama : '';
    }

    public function getTotalAttribute()
    {
        $totalMandiri = $this->presensi + $this->tugas_mandiri + $this->tugas4 + $this->tugas5 + $this->uts + $this->uas;
        $totalTugas = $this->presensi + $this->tugas1 + $this->tugas2 + $this->tugas3 + $this->tugas4 + $this->tugas5 + $this->uts + $this->uas;

        return $this->tugas_mandiri > 1 ? $totalMandiri : $totalTugas;
    }

    protected function tanggal(): Attribute
    {
        return Attribute::make(
            get: function () {
                return [
                    'from' => $this->getAttribute('tanggal_mulai') ?? '',
                    'to' => $this->getAttribute('tanggal_selesai') ?? '',
                ];
            },
            set: function ($value) {
                $from = data_get($value, 'from');
                $to = data_get($value, 'to');

                return [
                    'tanggal_mulai' => $from ?: null,
                    'tanggal_selesai' => $to ?: null,
                ];
            }
        );
    }

    protected function jamMulai(): Attribute
    {
        return Attribute::make(
            get: fn($value) => $value ? \Carbon\Carbon::parse($value)->format('H:i') : '',
            set: fn($value) => $value ? \Carbon\Carbon::parse($value)->format('H:i') : null,
        );
    }

    protected function jamSelesai(): Attribute
    {
        return Attribute::make(
            get: fn($value) => $value ? \Carbon\Carbon::parse($value)->format('H:i') : '',
            set: fn($value) => $value ? \Carbon\Carbon::parse($value)->format('H:i') : null,
        );
    }

    protected function tanggalMulai(): Attribute
    {
        return Attribute::make(
            get: fn($value) => $value ? \Carbon\Carbon::parse($value)->format('Y-m-d') : '',
            set: fn($value) => $value ? \Carbon\Carbon::parse($value)->format('Y-m-d') : null,
        );
    }

    protected function tanggalSelesai(): Attribute
    {
        return Attribute::make(
            get: fn($value) => $value ? \Carbon\Carbon::parse($value)->format('Y-m-d') : '',
            set: fn($value) => $value ? \Carbon\Carbon::parse($value)->format('Y-m-d') : null,
        );
    }

    public function scopeSearch($query, $search = null)
    {
        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('nama', 'like', "%{$search}%")
                    ->orWhere('mk_kode', 'like', "%{$search}%");
            });
        }

        return $query;
    }

    public function program()
    {
        return $this->belongsTo(Program::class, 'program_id', 'id');
    }

    public function ruang()
    {
        return $this->belongsTo(Ruang::class, 'ruang_id');
    }

    public function matakuliah()
    {
        return $this->belongsTo(Matakuliah::class, 'matakuliah_id');
    }

    public function dosen()
    {
        return $this->belongsTo(User::class, 'dosen_id');
    }

    public function jumlahMahasiswa()
    {
        return $this->hasMany(Krs::class, 'jadwal_id');
    }

    public function kelas()
    {
        return $this->belongsTo(Kelas::class, 'kelas_id');
    }

    public function hari()
    {
        return $this->belongsTo(Hari::class, 'hari_id');
    }

    public function tahunAkademik()
    {
        return $this->belongsTo(TahunAkademik::class, 'tahun_akademik_id');
    }

    public function prodi()
    {
        return $this->belongsTo(Prodi::class, 'prodi_id');
    }

    public static function boot()
    {
        parent::boot();

        static::creating(function ($model) {
            if (Auth::check()) {
                $model->created_by = Auth::id();
            }
        });

        static::updating(function ($model) {
            if (Auth::check()) {
                $model->updated_by = Auth::id();
            }
        });
    }
}
