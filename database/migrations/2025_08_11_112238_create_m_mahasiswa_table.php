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
        Schema::create('m_mahasiswa', function (Blueprint $table) {
            $table->id();
            $table->char('nim', 36)->nullable();
            $table->char('mahasiswa_dikit_id', 36)->nullable();
            $table->char('mahasiswa_reg_dikti_id', 36)->nullable();
            $table->integer('ip_id')->nullable();
            $table->integer('user_id')->nullable();
            $table->string('nim_sementara')->nullable();
            $table->char('pmb_id', 36)->nullable();
            $table->char('nisn', 36)->nullable();
            $table->char('stt', 36)->nullable();
            $table->char('nps', 36)->nullable();
            $table->char('tahun_id', 36)->nullable();
            $table->integer('fakultas_id')->nullable();
            $table->integer('bipot_id')->nullable();
            $table->integer('status_awal_id')->nullable();
            $table->integer('jalur_masuk_id')->nullable();
            $table->integer('jenis_pembiayaan_id')->nullable();
            $table->integer('status_mahasiswa_id')->nullable();
            $table->integer('status_kelompok_id')->nullable();
            $table->integer('biaya_studi_id')->nullable();

            $table->integer('program_id')->nullable();
            $table->integer('prodi_id')->nullable();
            $table->integer('kelas_id')->nullable();
            $table->char('penasihat_akademik', 36)->nullable();
            $table->integer('kurikulum_id')->nullable();
            $table->double('ipk', 8, 2)->nullable();
            $table->double('ips', 8, 2)->nullable();
            $table->double('total_sks', 8, 2)->nullable();
            $table->char('predikat', 36)->nullable();

            $table->char('tahun_ganti_status', 10)->nullable();
            $table->char('tahun_lulus', 10)->nullable();
            $table->char('no_transkip', 36)->nullable();
            $table->char('tanggal_sk_keluar', 36)->nullable();
            $table->char('sk_keluar', 36)->nullable();
            $table->char('tanggal_sk_masuk', 36)->nullable();
            $table->date('tanggal_ijazah')->nullable();
            $table->char('no_ijazah', 36)->nullable();
            $table->char('nin', 36)->nullable();
            $table->char('rnd_ijazah', 100)->nullable();
            $table->char('rnd_ras', 36)->nullable();
            $table->integer('matri_id')->nullable();
            $table->integer('kampus_id')->nullable();
            $table->string('foto')->nullable();
            $table->string('nama')->nullable();
            $table->string('nama_panggilan')->nullable();

            $table->integer('biodata_id')->nullable();
            $table->integer('created_by')->nullable();
            $table->integer('updated_by')->nullable();
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_mahasiswa');
    }
};
