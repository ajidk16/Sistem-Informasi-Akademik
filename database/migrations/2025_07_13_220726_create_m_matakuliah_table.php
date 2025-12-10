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
        Schema::create('m_matakuliah', function (Blueprint $table) {
            $table->id();

            // Basic Information
            $table->unsignedBigInteger('master_mk_id')->comment('Master Mk id');
            $table->string('singkatan', 10)->nullable()->comment('Singkatan Mata Kuliah');

            // Foreign Keys - Relations
            $table->unsignedBigInteger('kurikulum_id')->nullable()->comment('ID Kurikulum');
            $table->unsignedBigInteger('jenis_mk_id')->nullable()->comment('ID Jenis Mata Kuliah');
            $table->unsignedBigInteger('jenis_pilihan_id')->nullable()->comment('ID Jenis Pilihan');
            $table->unsignedBigInteger('jenis_kurikulum_id')->nullable()->comment('ID Jenis Kurikulum');
            $table->unsignedBigInteger('konsentrasi_id')->nullable()->comment('ID Konsentrasi');
            $table->unsignedBigInteger('penanggung_jawab_id')->nullable()->comment('ID Penanggung Jawab');

            // SKS Information
            $table->integer('sks_tatap_muka')->default(0)->comment('SKS Tatap Muka');
            $table->integer('sks_praktikum')->default(0)->comment('SKS Praktikum');
            $table->integer('sks_praktek_lapangan')->default(0)->comment('SKS Praktek Lapangan');
            $table->integer('sks_simulasi')->default(0)->comment('SKS Simulasi');
            $table->integer('sks_total')->default(0)->comment('SKS Total');

            // Academic Information
            $table->integer('sesi')->default(1)->comment('Jumlah Sesi');
            $table->integer('jumlah_tatap_muka')->default(0)->comment('Jumlah Tatap Muka');
            $table->decimal('sks_tempuh', 3, 1)->default(0)->comment('SKS Tempuh');
            $table->decimal('sks_minimal', 3, 1)->default(0)->comment('SKS Minimal');
            $table->decimal('ipk_minimal', 3, 2)->default(0)->comment('IPK Minimal');

            // Boolean Fields
            $table->boolean('punya_responsi')->default(false)->comment('Punya Responsi/Lab');
            $table->boolean('wajib')->default(false)->comment('Mata Kuliah Wajib');
            $table->boolean('praktek_kerja')->default(false)->comment('Praktek Kerja Lapangan');
            $table->boolean('pengenalan_lapangan')->default(false)->comment('Pengenalan Lapangan');
            $table->boolean('komprehensif')->default(false)->comment('Ujian Komprehensif');
            $table->boolean('kompetensi')->default(false)->comment('Mata Kuliah Kompetensi');
            $table->boolean('non_sks')->default(false)->comment('Non SKS');
            $table->boolean('tugas_akhir')->default(false)->comment('Tugas Akhir');

            // Additional Information
            $table->text('keterangan')->nullable()->comment('Keterangan Tambahan');
            $table->boolean('status')->default(true)->comment('Status Aktif');

            // Audit Fields
            $table->integer('created_by')->nullable()->comment('Dibuat Oleh');
            $table->integer('updated_by')->nullable()->comment('Diupdate Oleh');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_matakuliah');
    }
};
