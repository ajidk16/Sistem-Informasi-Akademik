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
        Schema::create('m_jenis_pegawai', function (Blueprint $table) {
            $table->id();
            $table->string('nama')->comment('Nama jenis pegawai');
            $table->enum('status', ['aktif', 'nonaktif'])->default('aktif')->comment('Status jenis pegawai');
            $table->integer('created_by')->nullable()->comment('ID Pengguna yang membuat entri ini');
            $table->integer('updated_by')->nullable()->comment('ID Pengguna Update');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_jenis_pegawai');
    }
};
