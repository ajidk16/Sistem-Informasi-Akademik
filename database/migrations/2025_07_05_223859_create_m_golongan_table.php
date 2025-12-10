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
        Schema::create('m_golongan', function (Blueprint $table) {
            $table->id();
            $table->string('kode')->unique()->comment('Kode Golongan');
            $table->string('kategori')->nullable()->comment('Kategori Golongan');
            $table->string('pangkat')->nullable()->comment('Pangkat Golongan');
            $table->string('nama')->nullable()->comment('Nama Keterangan Golongan');
            $table->integer('tunjangan_fungsional')->nullable()->comment('Tunjangan Fungsional Golongan');
            $table->integer('tunjangan_sks')->nullable()->comment('Tunjangan Fungsional Golongan');
            $table->integer('tunjangan_transport')->nullable()->comment('Tunjangan Transport Golongan');
            $table->integer('tunjangan_tetap')->nullable()->comment('Tunjangan Tetap Golongan');
            $table->integer('prodi_id')->nullable()->comment('ID Program Studi');
            $table->enum('status', ['aktif', 'nonaktif'])->default('aktif')->comment('Status Golongan');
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
        Schema::dropIfExists('m_golongan');
    }
};
