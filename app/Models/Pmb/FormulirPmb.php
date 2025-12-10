<?php

namespace App\Models\Pmb;

use App\Models\KaPmb\SetupPmb\SetupPmbStatusAwal;
use App\Models\KaPmb\SetupPmb\SetupPmbSumberInformasi;
use App\Models\MasterData\Kampus;
use App\Models\MasterData\Kelompok;
use App\Models\MasterData\Mahasiswa\Biodata;
use App\Models\MasterData\Mahasiswa\Mahasiswa;
use App\Models\MasterData\Prodi;
use App\Models\MasterData\Program;
use App\Models\MasterData\Referensi\BiayaStudi;
use App\Models\MasterData\Referensi\JalurMasuk;
use App\Models\MasterData\Referensi\JenisBiaya;
use App\Models\MasterData\Referensi\PendidikanTerakhir;
use Illuminate\Database\Eloquent\Model;

class FormulirPmb extends Model
{
    protected $table = 'pmb_formulir';

    protected $fillable = [
        'noaplikan',
        'setup_pmb_formulir_id',
        'nama',
        'nopmb',
        'jenis_pendaftar_id',
        'sumber_biaya_studi_id',
        'jenis_pembiayaan_id',
        'pendidikan_terakhir_id',
        'jalur_masuk_id',
        'jenis_sekolah_id',
        'sekolah_id',
        'jurusan_sekolah_id',
        'nisn',
        'tahun_lulus',
        'alamat_sekolah',
        'kampus_id',
        'prodi_id',
        'kelompok_id',
        'program_id',
        'biodata_id',
        'created_by',
        'updated_by',
    ];

    public function scopeSearch($query)
    {
        if ($search = request()->input('search')) {
            $query->whereAny([
                'nama',
                'noaplikan',
                'nopmb',
            ], 'like', "%{$search}%");
        }

        return $query;
    }

    public function pembayaranFormulir()
    {
        return $this->belongsTo(PembayaranFormulir::class, 'setup_pmb_formulir_id', 'id');
    }

    public function biodata()
    {
        return $this->belongsTo(Biodata::class, 'biodata_id', 'id');
    }

    public function sekolah()
    {
        return $this->belongsTo(Sekolah::class, 'sekolah_id', 'id');
    }

    public function prodi()
    {
        return $this->belongsTo(Prodi::class, 'prodi_id', 'id')->withDefault([
            'nama_prodi' => '-',
        ]);
    }

    public  function  jenisPembiayaan()
    {
        return $this->belongsTo(JenisBiaya::class, 'jenis_pembiayaan_id', 'id');
    }

    public function program()
    {
        return $this->belongsTo(Program::class, 'program_id', 'id');
    }

    public function kampus()
    {
        return $this->belongsTo(Kampus::class, 'kampus_id', 'id');
    }

    public function kelompok()
    {
        return $this->belongsTo(Kelompok::class, 'kelompok_id', 'id');
    }

    public function status_awal()
    {
        return $this->belongsTo(SetupPmbStatusAwal::class, 'jenis_pendaftar_id', 'id');
    }

    public function mahasiswa()
    {
        return $this->hasOne(Mahasiswa::class, 'pmb_id', 'id')->withDefault([
            'nim' => '-',
        ]);
    }

    public function jalurMasuk()
    {
        return $this->belongsTo(JalurMasuk::class, 'jalur_masuk_id', 'id')->withDefault([
            'name' => '-',
        ]);
    }

    public function sumberInformasi()
    {
        return $this->belongsTo(SetupPmbSumberInformasi::class, 'sumber_informasi_id', 'id')->withDefault([
            'name' => '-',
        ]);
    }

    public  function  sumberBiayaStudi()
    {
        return $this->belongsTo(BiayaStudi::class, 'sumber_biaya_studi_id', 'id')->withDefault([
            'name' => '-',
        ]);
    }

    public  function pendidikanTerakhir()
    {
        return $this->belongsTo(PendidikanTerakhir::class, 'pendidikan_terakhir_id', 'id')->withDefault([
            'name' => '-',
        ]);
    }
}
