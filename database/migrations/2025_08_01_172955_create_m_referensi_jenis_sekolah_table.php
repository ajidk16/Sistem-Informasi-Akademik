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
        Schema::create('m_referensi_jenis_sekolah', function (Blueprint $table) {
            $table->id();
            $table->string('nama')->comment('Nama Jenis Sekolah');
            $table->string('kode')->unique()->comment('Kode unik untuk jenis sekolah');
            $table->boolean('status')->default(true)->comment('Status aktif atau tidaknya jenis sekolah');
            $table->integer('created_by')->nullable()->comment('ID pengguna yang membuat data ini');
            $table->integer('updated_by')->nullable()->comment('ID pengguna yang terakhir mengupdate data ini');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_referensi_jenis_sekolah');
    }
};
