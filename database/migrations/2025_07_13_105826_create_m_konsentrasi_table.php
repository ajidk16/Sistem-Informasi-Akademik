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
        Schema::create('m_konsentrasi', function (Blueprint $table) {
            $table->id();
            $table->string('kode', 32)->comment('Kode Konsentrasi');
            $table->string('nama', 128)->comment('Nama Konsentrasi');
            $table->text('keterangan')->nullable()->comment('Keterangan Konsentrasi');
            $table->boolean('status')->default(true)->comment('Status  Aktif');
            $table->integer('created_by')->nullable()->comment('ID User yang membuat');
            $table->integer('updated_by')->nullable()->comment('ID User yang mengubah');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_konsentrasi');
    }
};
