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
        Schema::create('m_prodi_ruang', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('ruang_id');
            $table->unsignedBigInteger('prodi_id');
            $table->timestamps();

            $table->foreign('ruang_id')->references('id')->on('m_ruang')->onDelete('cascade');
            $table->foreign('prodi_id')->references('id')->on('m_prodi')->onDelete('cascade');
            $table->unique(['ruang_id', 'prodi_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_prodi_ruang');
    }
};
