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
        Schema::create('m_matkul_maxsks', function (Blueprint $table) {
            $table->id();
            $table->integer('prodi_id')->comment('Program Studi');
            $table->double('dari_ips', 12, 2)->comment('Dari IPS');
            $table->double('sampai_ips', 12, 2)->comment('Sampai IPS');
            $table->double('sks', 12, 2)->comment('SKS');
            $table->integer('kelompok_id')->comment('Kelompok');
            $table->boolean('semester_pendek')->default(false)->comment('Semester Pendek');
            $table->boolean('status')->default(true)->comment('Status');
            $table->integer('created_by')->nullable()->comment('Created By');
            $table->integer('updated_by')->nullable()->comment('Updated By');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_matkul_maxsks');
    }
};
