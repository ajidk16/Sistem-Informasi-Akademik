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
        Schema::create('m_biaya_potongan_mahasiswa', function (Blueprint $table) {
            $table->id();
            $table->string('kode_tahun');
            $table->string('kode_sk')->nullable();
            $table->string('nama');
            $table->text('catatan')->nullable();
            $table->boolean('default')->default(false);
            $table->boolean('bipot')->default(false);
            $table->integer('batas_konfirmasi_bayar');
            $table->integer('batas_bayar_uts')->default(0);
            $table->decimal('batas_bayar_uts_nominal', 15, 2)->default(0);

            $table->integer('batas_bayar_uas')->default(0);
            $table->decimal('batas_bayar_uas_nominal', 15, 2)->default(0);

            $table->boolean('status')->default(false);
            $table->unsignedBigInteger('prodi_id')->nullable();
            $table->unsignedBigInteger('program_id')->nullable();
            $table->integer('created_by')->nullable();
            $table->integer('updated_by')->nullable();
            $table->timestamps();

            $table->foreign('prodi_id')->references('id')->on('m_prodi')->onDelete('set null');
            $table->foreign('program_id')->references('id')->on('m_program')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_biaya_potongan_mahasiswa');
    }
};
