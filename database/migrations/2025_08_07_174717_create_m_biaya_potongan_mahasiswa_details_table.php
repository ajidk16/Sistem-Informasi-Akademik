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
        Schema::create('m_biaya_potongan_mahasiswa_details', function (Blueprint $table) {
            $table->id();
            $table->foreignId('m_biaya_potongan_id')->nullable();
            $table->foreignId('m_biaya_potongan_mahasiswa_id')->nullable();
            $table->string('tambahan_nama')->nullable();
            $table->integer('jenis')->default(0);
            $table->integer('prioritas')->nullable();
            $table->integer('jumlah')->nullable();
            $table->integer('nominal')->nullable();
            $table->integer('kali_sesi')->nullable();
            $table->integer('per_sesi')->nullable();
            $table->integer('mulai_sesi')->nullable();
            $table->boolean('otomatis')->nullable()->default(false);
            $table->boolean('per_matakuliah')->nullable()->default(false);
            $table->boolean('konversi')->nullable()->default(false);
            $table->boolean('per_sks')->nullable()->default(false);
            $table->boolean('per_lab')->nullable()->default(false);
            $table->boolean('remedial')->nullable()->default(false);
            $table->boolean('praktek_kerja')->nullable()->default(false);
            $table->boolean('semester_pendek')->nullable()->default(false);
            $table->integer('saat_id')->nullable();
            $table->boolean('grade_nilai')->nullable()->default(false);
            $table->boolean('grade_ipk')->nullable()->default(false);
            $table->boolean('status_kelompok')->nullable()->default(false);
            $table->boolean('status')->nullable()->default(true);
            $table->boolean('script')->nullable()->default(false);
            $table->string('script_text')->nullable();
            $table->string('status_awal_id')->nullable();
            $table->string('status_mahasiswa_id')->nullable();
            $table->string('status_potongan_id')->nullable();
            $table->string('status_kelompok_id')->nullable();
            $table->string('grade_nilai_id')->nullable();
            $table->integer('created_by')->nullable();
            $table->integer('updated_by')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_biaya_potongan_mahasiswa_details');
    }
};
