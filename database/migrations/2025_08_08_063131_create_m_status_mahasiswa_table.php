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
        Schema::create('m_status_mahasiswa', function (Blueprint $table) {
            $table->id();
            $table->string('kode');
            $table->string('kampus_id')->nullable();
            $table->string('nama');
            $table->integer('nilai')->default(0);
            $table->boolean('status_semester')->default(true);
            $table->boolean('keluar')->default(true);
            $table->boolean('status_kembali')->default(true);
            $table->boolean('def')->default(true);
            $table->boolean('lulus')->default(true);
            $table->boolean('status')->default(true);
            $table->integer('created_by')->nullable();
            $table->integer('updated_by')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_status_mahasiswa');
    }
};
