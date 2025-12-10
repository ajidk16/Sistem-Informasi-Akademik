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
        Schema::create('m_wisuda', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('fakultas_id')->nullable();
            $table->char('tahun_akademik_id', 36)->nullable();
            $table->string('sk_wisudawan')->nullable();
            $table->string('nama');
            $table->string('keterangan')->nullable();
            $table->date('tanggal_mulai')->nullable();
            $table->date('tanggal_selesai')->nullable();
            $table->date('tanggal_wisuda')->nullable();
            $table->date('tanggal_mulai_koreksi')->nullable();
            $table->date('tanggal_selesai_koreksi')->nullable();
            $table->date('tanggal_mulai_serah')->nullable();
            $table->date('tanggal_selesai_serah')->nullable();
            $table->date('tanggal_terbit')->nullable();
            $table->string('file')->nullable();
            $table->unsignedBigInteger('jumlah')->default(0);
            $table->char('no_universitas', 36)->nullable();
            $table->char('no_fakultas', 36)->nullable();
            $table->char('no_prodi', 36)->nullable();
            $table->char('tahun_s1', 36)->nullable();
            $table->char('tahun_d3', 36)->nullable();
            $table->unsignedBigInteger('created_by')->nullable();
            $table->unsignedBigInteger('updated_by')->nullable();
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_wisuda');
    }
};
