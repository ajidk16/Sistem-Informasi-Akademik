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
        Schema::create('m_biodata_kantor', function (Blueprint $table) {
            $table->id();
            $table->string('name', 255);
            $table->string('alamat', 255)->nullable();
            $table->string('rt', 3)->nullable();
            $table->string('rw', 3)->nullable();
            $table->foreignId('province_id')->nullable();
            $table->foreignId('kota_id')->nullable();
            $table->foreignId('kecamatan_id')->nullable();
            $table->foreignId('desa_id')->nullable();
            $table->string('kode_pos', 10)->nullable();
            $table->foreignId('negara_id')->nullable();
            $table->string('phone', 20)->nullable();
            $table->foreignId('biodata_id')->nullable();
            $table->boolean('status')->default(true);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_biodata_kantor');
    }
};
