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
        Schema::create('m_biodata_rekening', function (Blueprint $table) {
            $table->id();
            $table->integer('biodata_id')->nullable();
            $table->char('bank', 36)->nullable();
            $table->string('nama_rekening', 100)->nullable();
            $table->char('nomor_rekening', 36)->nullable();
            $table->char('nomor_kip', 36)->nullable();
            $table->char('nomor_ukt', 36)->nullable();
            $table->char('nomor_disdik', 36)->nullable();
            $table->integer('created_by')->nullable();
            $table->integer('updated_by')->nullable();
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_biodata_rekening');
    }
};
