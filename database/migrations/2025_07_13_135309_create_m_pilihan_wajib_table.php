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
        Schema::create('m_pilihan_wajib', function (Blueprint $table) {
            $table->id();
            $table->char('kode', 32)->comment('Kode Pilihan Wajib');
            $table->string('nama', 128)->comment('Nama Pilihan Wajib');
            $table->boolean('status_tugas_akhir')->default(true)->comment('Status Pilihan Wajib');
            $table->boolean('status')->default(true)->comment('Status Pilihan Wajib');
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
        Schema::dropIfExists('m_pilihan_wajib');
    }
};
