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
        Schema::create('m_negara', function (Blueprint $table) {
            $table->id();
            $table->string('kode', 10)->unique()->comment('Kode Negara');
            $table->string('nama', 100)->comment('Nama Negara');
            $table->boolean('status')->default(true)->comment('Status Negara (Aktif/Tidak Aktif)');
            $table->unsignedBigInteger('created_by')->nullable()->comment('ID Pengguna yang membuat data');
            $table->unsignedBigInteger('updated_by')->nullable()->comment('ID Pengguna yang memperbarui data');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_negara');
    }
};
