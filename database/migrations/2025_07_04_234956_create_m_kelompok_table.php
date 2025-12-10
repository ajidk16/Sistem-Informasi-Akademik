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
        Schema::create('m_kelompok', function (Blueprint $table) {
            $table->id();
            $table->string('kode')->unique()->comment('Kode Kelompok');
            $table->string('nama')->unique()->comment('Kode Kelompok');
            $table->enum('status', ['aktif', 'nonaktif'])->default('aktif')->comment('Status Kelompok');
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
        Schema::dropIfExists('m_kelompok');
    }
};
