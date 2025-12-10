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
        Schema::create('m_status_pegawai', function (Blueprint $table) {
            $table->id();
            $table->string('kode')->comment('Kode status pegawai');
            $table->string('nama')->comment('Nama status pegawai');
            $table->enum('status', ['aktif', 'nonaktif'])->default('aktif')->comment('Status pegawai, aktif atau nonaktif');
            $table->foreignId('created_by')->nullable()->constrained('users')->onDelete('set null')->comment('ID pengguna yang membuat entri ini');
            $table->foreignId('updated_by')->nullable()->constrained('users')->onDelete('set null')->comment('ID pengguna yang memperbarui entri ini');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_status_pegawai');
    }
};
