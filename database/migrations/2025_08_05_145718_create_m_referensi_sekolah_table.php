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
        Schema::create('m_referensi_sekolah', function (Blueprint $table) {
            $table->id();
            $table->char('kode')->nullable();
            $table->string('nama')->nullable();
            $table->string('alamat_1')->nullable();
            $table->string('alamat_2')->nullable();

            $table->string('kota')->nullable();
            $table->string('kota_id')->nullable();
            $table->string('provinsi')->nullable();
            $table->string('provinsi_id')->nullable();
            $table->string('kode_pos')->nullable();
            $table->string('jenis_sekolah')->nullable();
            $table->string('telephone')->nullable();
            $table->string('email')->nullable();
            $table->string('website')->nullable();

            $table->boolean('status')->default(true)->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_referensi_sekolah');
    }
};
