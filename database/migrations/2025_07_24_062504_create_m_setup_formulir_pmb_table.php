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
        Schema::create('m_setup_formulir_pmb', function (Blueprint $table) {
            $table->id();
            $table->string('nama');
            $table->integer('jumlah_pilihan');
            $table->integer('harga');
            $table->boolean('usm');
            $table->boolean('wawancara');
            $table->boolean('prasyarat');
            $table->json('syarat')->nullable();
            $table->string('keterangan')->nullable();
            $table->integer('jenjang_id')->nullable();
            $table->integer('program_id')->nullable();
            $table->integer('gelombang_id')->nullable();
            $table->boolean('status');
            $table->integer('created_by');
            $table->integer('updated_by')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_setup_formulir_pmb');
    }
};
