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
        Schema::create('m_prodi_kegiatan_presensi', function (Blueprint $table) {
            $table->id();

            $table->unsignedBigInteger('kegiatan_kelompok_id')->nullable()->comment('kegiatan kelompok');
            $table->unsignedBigInteger('peserta_id')->nullable();
            $table->string('nama', 255)->nullable();
            $table->string('sebagai', 59)->nullable();
            $table->boolean('hadir')->nullable();
            $table->bigInteger('nomor_sertifikat')->nullable();
            $table->boolean('cetak')->nullable();
            $table->dateTime('tanggal_cetak')->nullable();
            $table->string('whatsapp', 21)->nullable();
            $table->softDeletes();
            $table->unsignedBigInteger('created_by')->nullable();
            $table->unsignedBigInteger('updated_by')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_prodi_kegiatan_presensi');
    }
};
