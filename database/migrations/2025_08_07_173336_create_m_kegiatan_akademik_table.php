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
        Schema::create('m_kegiatan_akademik', function (Blueprint $table) {

            $table->id();
            $table->uuid('qrcode')->nullable();
            $table->uuid('token')->nullable();
            $table->date('tanggal')->nullable();
            $table->string('kode_kegiatan')->nullable();
            $table->string('nama')->nullable();
            $table->string('materi')->nullable();
            $table->string('keterangan')->nullable();
            $table->unsignedBigInteger('tahun_akademik_id');
            $table->unsignedBigInteger('jenis_aktivitas_id')->nullable();
            $table->unsignedBigInteger('kampus_id')->nullable();
            $table->unsignedBigInteger('fakultas_id')->nullable();
            $table->text('file')->nullable();
            $table->text('file_2')->nullable();
            $table->text('materi_sertifikat')->nullable();
            $table->string('format_nomor')->nullable();
            $table->string('pejabat')->nullable();
            $table->boolean('status')->default(false);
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
        Schema::dropIfExists('m_kegiatan_akademik');
    }
};
