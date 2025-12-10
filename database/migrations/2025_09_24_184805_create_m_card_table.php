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
        Schema::create('m_card', function (Blueprint $table) {
            $table->id();
            $table->char('nim', 36)->nullable();
            $table->unsignedBigInteger('fakultas_id')->nullable();
            $table->integer('cetak_kartu')->default(0);
            $table->boolean('terima')->nullable();
            $table->date('tanggal_cetak')->nullable();
            $table->date('tanggal_terima')->nullable();
            $table->unsignedBigInteger('created_by')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_card');
    }
};
