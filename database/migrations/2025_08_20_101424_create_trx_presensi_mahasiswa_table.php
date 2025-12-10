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
        Schema::create('trx_presensi_mahasiswa', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('jadwal_kuliah_id');
            $table->unsignedBigInteger('jadwal_mengajar_id');
            $table->unsignedBigInteger('krs_id');
            $table->unsignedBigInteger('mahasiswa_id');
            $table->unsignedBigInteger('jenis_presensi_id');
            $table->date('tanggal');
            $table->time('jam');
            $table->string('catatan')->nullable();
            $table->boolean('qrcode')->nullable();
            $table->bigInteger('nilai')->nullable();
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
        Schema::dropIfExists('trx_presensi_mahasiswa');
    }
};
