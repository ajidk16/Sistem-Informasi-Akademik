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
        Schema::create('trx_jadwal_mengajar', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('tahun_akademik_id');
            $table->unsignedBigInteger('jadwal_kuliah_id');
            $table->bigInteger('pertemuan');
            $table->unsignedBigInteger('dosen_id');
            $table->date('tanggal');
            $table->time('jam_mulai');
            $table->time('jam_selesai');
            $table->boolean('hitung')->default(false)->nullable();
            $table->boolean('status_kelompok')->default(false);
            $table->string('bentuk_kegiatan', 20)->nullable();
            $table->string('catatan')->nullable();
            $table->char('token', 64)->nullable()->unique();
            $table->string('qrcode')->nullable();
            $table->unsignedBigInteger('honor_dosen_id')->nullable();
            $table->bigInteger('sks_honor')->nullable()->comment('Nilai honor SKS');
            $table->bigInteger('tunjangan_sks')->nullable();
            $table->bigInteger('tunjangan_transport')->nullable();
            $table->bigInteger('tunjangan_tetap')->nullable();
            $table->boolean('status')->nullable()->default(false)->comment('Status jadwal mengajar, apakah sudah dihadiri atau belum');
            $table->bigInteger('deleted_at')->nullable();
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
        Schema::dropIfExists('trx_jadwal_mengajar');
    }
};
