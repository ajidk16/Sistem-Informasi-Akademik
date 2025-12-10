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
        Schema::create('m_referensi_biaya_studi', function (Blueprint $table) {
            $table->id();
            $table->string('nama')->comment('Nama biaya studi');
            $table->string('kode')->unique()->comment('Kode unik untuk biaya studi');
            $table->boolean('beasiswa')->default(false)->comment('Apakah biaya studi ini termasuk beasiswa');
            $table->boolean('status')->default(true)->comment('Status aktif atau tidaknya biaya studi');
            $table->integer('created_by')->nullable()->comment('ID pengguna yang membuat data ini');
            $table->integer('updated_by')->nullable()->comment('ID pengguna yang terakhir mengupdate data ini');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_referensi_biaya_studi');
    }
};
