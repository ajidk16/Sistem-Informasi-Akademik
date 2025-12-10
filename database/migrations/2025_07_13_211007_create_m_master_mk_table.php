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
        Schema::create('m_master_mk', function (Blueprint $table) {
            $table->id();
            $table->string('kode', 36)->unique()->comment('Kode Mata Kuliah');
            $table->string('nama', 255)->comment('Nama Mata Kuliah');
            $table->integer('sks_tatapmuka')->default(0)->comment('SKS Tatap Muka');
            $table->integer('sks_praktek')->default(0)->comment('SKS Praktikum');
            $table->integer('sks_praktek_lapangan')->default(0)->comment('SKS Praktek Lapangan');
            $table->integer('sks_simulasi')->default(0)->comment('Simulasi SKS');
            $table->integer('total_sks')->default(0)->comment('Total SKS');
            $table->boolean('status')->default(true)->comment('Status Mata Kuliah');
            $table->integer('created_by')->nullable()->comment('ID User yang membuat');
            $table->integer('updated_by')->nullable()->comment('ID User yang mengubah');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_master_mk');
    }
};
