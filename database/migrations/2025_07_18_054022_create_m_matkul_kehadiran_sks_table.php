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
        Schema::create('m_matkul_kehadiran_sks', function (Blueprint $table) {
            $table->id();
            $table->integer('prodi_id')->comment('Program Studi ID');
            $table->double('sks')->comment('SKS');
            $table->boolean('status')->default(true)->comment('Status');
            $table->integer('kehadiran')->comment('Kehadiran');
            $table->integer('maksimum_absen')->comment('Max Absen');
            $table->integer('created_by')->comment('Created By');
            $table->integer('updated_by')->nullable()->comment('Updated By');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_matkul_kehadiran_sks');
    }
};
