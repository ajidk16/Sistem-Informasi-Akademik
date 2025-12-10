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
        Schema::create('m_jenis_aktivitas', function (Blueprint $table) {

            $table->id();
            $table->string('nama', 255)->nullable();
            $table->string('kode', 255)->nullable();
            $table->string('keterangan', 255)->nullable();
            $table->boolean('non_akademik')->nullable()->default(false);
            $table->boolean('mbkm')->nullable()->default(false);
            $table->boolean('ta')->nullable()->default(false);
            $table->boolean('status')->nullable()->default(true);
            $table->unsignedBigInteger('created_by')->nullable();
            $table->unsignedBigInteger('updated_by')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_jenis_aktivitas');
    }
};
