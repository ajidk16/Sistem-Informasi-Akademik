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
        Schema::create('m_prodi_kegiatan_kelompok', function (Blueprint $table) {
            $table->id();
            $table->foreignId('kegiatan_id')->nullable()->constrained('m_kegiatan_akademik')->onDelete('set null');
            $table->foreignId('kampus_id')->nullable()->constrained('m_kampus')->onDelete('set null');
            $table->uuid('tahun_id')->nullable();
            $table->string('nama')->nullable();
            $table->integer('kapasitas_min')->nullable();
            $table->integer('kapasitas_max')->nullable();
            $table->boolean('status')->nullable();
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
        Schema::dropIfExists('m_prodi_kegiatan_kelompok');
    }
};
