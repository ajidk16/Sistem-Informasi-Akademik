<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('trx_krs', function (Blueprint $table) {
            $table->id();
            // Relasi dan referensi dasar
            $table->unsignedBigInteger('khs_id')->nullable();
            $table->unsignedBigInteger('mahasiswa_id')->nullable();
            $table->unsignedBigInteger('tahun_akademik_id')->nullable();
            $table->unsignedBigInteger('sp')->default(0); // semester/periode

            // Informasi Mata Kuliah
            $table->unsignedBigInteger('jadwal_id')->nullable();
            $table->unsignedBigInteger('mk_id')->nullable();

            $table->string('mk_kode')->nullable();
            $table->string('mk_nama')->nullable();
            $table->unsignedBigInteger('sks')->default(0);
            $table->unsignedBigInteger('non_sks')->default(0);

            // Dosen & Biaya
            $table->unsignedBigInteger('dosen_id')->nullable();
            $table->unsignedBigInteger('harga_standar')->default(0);
            $table->unsignedBigInteger('harga')->default(0);
            $table->unsignedBigInteger('bayar')->default(0);

            // Komponen Penilaian
            $table->unsignedBigInteger('tugas_1')->default(0);
            $table->unsignedBigInteger('tugas_2')->default(0);
            $table->unsignedBigInteger('tugas_3')->default(0);
            $table->unsignedBigInteger('tugas_4')->default(0);
            $table->unsignedBigInteger('tugas_5')->default(0);
            $table->unsignedBigInteger('presensi')->default(0);
            $table->unsignedBigInteger('jumlah_presensi')->default(0);
            $table->unsignedBigInteger('uts')->default(0);
            $table->unsignedBigInteger('uas')->default(0);
            $table->unsignedBigInteger('responsi')->default(0);
            $table->double('nilai_akhir')->default(0);
            $table->string('grade_nilai')->nullable();
            $table->double('bobot_nilai')->default(0);

            // Sertifikat & Status
            $table->string('nomor_sertifikat')->nullable();
            $table->unsignedBigInteger('cetak_sertifikat')->default(0);
            $table->unsignedBigInteger('status_krs_id')->default(0);

            // Lain-lain / Flags
            $table->unsignedBigInteger('tinggi')->default(0);
            $table->unsignedBigInteger('transkrip_dikti')->default(0);
            $table->unsignedBigInteger('final')->default(0);
            $table->unsignedBigInteger('setara')->default(0);
            $table->unsignedBigInteger('mbkm')->default(0);
            $table->string('catatan')->nullable();
            $table->unsignedBigInteger('sedang_remedial')->default(0);
            $table->unsignedBigInteger('sedang_her')->default(0);
            $table->unsignedBigInteger('sah')->default(0);
            $table->unsignedBigInteger('koreksi')->default(0);

            // Audit
            $table->unsignedBigInteger('created_by')->nullable();
            $table->unsignedBigInteger('updated_by')->nullable();
            $table->softDeletes();
            $table->timestamps();

            // Index yang umum dipakai
            $table->index(['mahasiswa_id', 'tahun_akademik_id']);
            $table->index(['khs_id']);
            $table->index(['mk_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('trx_krs');
    }
};
