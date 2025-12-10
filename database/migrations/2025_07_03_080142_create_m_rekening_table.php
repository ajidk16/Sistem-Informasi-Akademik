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
        Schema::create('m_rekening', function (Blueprint $table) {
            $table->id();
            $table->string('nama_rekening')->comment('Nama Rekening');
            $table->string('nomor_rekening')->comment('Nomor Rekening');
            $table->string('kode', 20)->unique()->comment('Kode Bank Rekening');
            $table->string('bank')->comment('Nama Bank');
            $table->string('cabang')->nullable()->comment('Cabang Bank');
            $table->integer('kampus_id')->nullable()->comment('ID Kampus');
            $table->enum('status', ['aktif', 'nonaktif'])->default('aktif')->comment('Status Rekening');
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
        Schema::dropIfExists('m_rekening');
    }
};
