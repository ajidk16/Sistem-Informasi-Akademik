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
        Schema::create('m_ruang', function (Blueprint $table) {
            $table->id();
            $table->string('kode')->unique()->comment('Kode Ruang');
            $table->string('nama')->comment('Nama Ruang');
            $table->integer('kampus_id')->nullable()->comment('Kampus ');
            $table->integer('lantai')->nullable()->comment('Program Studi');
            $table->boolean('untuk_kuliah')->default(true)->comment('Status Ruang Kuliah');
            $table->integer('kapasitas')->default(0)->comment('Kapasitas Ruang Kuliah');
            $table->integer('kapasitas_ujian')->default(0)->comment('Kapasitas Ujian Ruang Kuliah');
            $table->boolean('jumlah_kolom_ujian')->default(false)->comment('Jumlah Kolom Ujian');
            $table->boolean('usm')->default(false)->comment('Ujian Saringan Masuk');
            $table->string('keterangan')->nullable()->comment('Keterangan Ruang');
            $table->enum('status', ['aktif', 'nonaktif'])->default('aktif')->comment('Status Ruang');
            $table->unsignedBigInteger('created_by')->nullable()->comment('ID User yang membuat');
            $table->unsignedBigInteger('updated_by')->nullable()->comment('ID User yang mengupdate');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_ruang');
    }
};
