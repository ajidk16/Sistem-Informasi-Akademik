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
        Schema::create('m_biodata_sekolah', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('biodata_id');
            $table->unsignedBigInteger('sekolah_id')->nullable();

            $table->unsignedBigInteger('jurusan_sekolah_id')->nullable();
            $table->string('nisn', 20)->nullable();
            $table->year('tahun_lulus')->nullable();
            $table->text('alamat_sekolah')->nullable();
            $table->string('no_ijazah')->nullable();
            $table->string('nilai_un')->nullable();
            $table->string('nilai_rapor')->nullable();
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
        Schema::dropIfExists('m_biodata_sekolah');
    }
};
