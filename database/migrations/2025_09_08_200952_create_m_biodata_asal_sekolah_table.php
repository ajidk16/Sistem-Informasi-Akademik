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
        Schema::create('m_biodata_asal_sekolah', function (Blueprint $table) {
            $table->id();
            $table->foreignId('sekolah_id')->nullable();
            $table->char('jenis_sekolah', 36)->nullable();
            $table->char('kode_jurusan', 36)->nullable();
            $table->char('tahun_lulus', 4)->nullable();
            $table->char('nisn', 10)->nullable();
            $table->double('nilai_sekolah')->nullable();
            $table->char('nps', 36)->nullable();
            $table->string('nomor_ijazah', 100)->nullable();
            $table->foreignId('biodata_id')->nullable();
            $table->boolean('status')->default(true);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_biodata_asal_sekolah');
    }
};
