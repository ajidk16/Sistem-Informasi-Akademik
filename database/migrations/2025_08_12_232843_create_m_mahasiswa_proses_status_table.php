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
        Schema::create('m_mahasiswa_proses_status', function (Blueprint $table) {
            $table->id();
            $table->char('mahasiswa_dikti_id', 36)->nullable();
            $table->integer('fakultas_id')->nullable();
            $table->date('tanggal')->nullable();
            $table->integer('tahun_akademik_id')->nullable();
            $table->string('sk')->nullable();
            $table->date('sk_tanggal')->nullable();
            $table->char('no_ijazah', 36)->nullable();
            $table->char('nin', 36)->nullable();
            $table->string('perihal')->nullable();
            $table->integer('mahasiswa_id')->nullable();
            $table->integer('status_mahasiswa_lama')->nullable();
            $table->integer('status_mahasiswa_id')->nullable();
            $table->string('pejabat')->nullable();
            $table->char('jabatan', 36)->nullable();
            $table->string('lampiran')->nullable();
            $table->string('keterangan')->nullable();
            $table->integer('created_by')->nullable();
            $table->integer('updated_by')->nullable();
            $table->softDeletes();
            $table->timestamps();
            // Primary key is already defined by $table->id()
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_mahasiswa_proses_status');
    }
};
