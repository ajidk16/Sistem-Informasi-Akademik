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
        Schema::create('m_referensi_pendidikan_terakhir', function (Blueprint $table) {
            $table->id();
            $table->string('nama', 100)->unique()->comment('Nama Pendidikan Terakhir');
            $table->char('kode', 36)->comment('Urutan untuk pengurutan');
            $table->boolean('status')->default(true)->comment('Status Aktif');
            $table->foreignId('created_by')->nullable()->comment('ID User yang membuat');
            $table->foreignId('updated_by')->nullable()->comment('ID User yang mengupdate');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_referensi_pendidikan_terakhir');
    }
};
