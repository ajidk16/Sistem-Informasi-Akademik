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
        Schema::create('m_jenis_mk', function (Blueprint $table) {
            $table->id();
            $table->integer('urutan')->default(0)->comment('Urutan Jenis Mata Kuliah');
            $table->string('singkatan', 32)->comment('SIngkatan Jenis Mata Kuliah');
            $table->string('nama', 128)->comment('Nama Jenis Mata Kuliah');
            $table->string('nama_inggris', 128)->nullable()->comment('Nama Jenis Mata Kuliah Bahasa Inggris');
            $table->integer('prodi_id')->nullable()->comment('ID Prodi');
            $table->boolean('status')->default(true)->comment('Status Jenis Mata Kuliah');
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
        Schema::dropIfExists('m_jenis_mk');
    }
};
