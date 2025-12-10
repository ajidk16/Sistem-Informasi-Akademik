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
        Schema::create('m_matkul_paket_matakuliah', function (Blueprint $table) {
            $table->id();
            $table->integer('prodi_id')->foreign()->references('id')->on('m_prodi');
            $table->integer('kurikulum_id')->foreign()->references('id')->on('m_kurikulum');
            $table->string('name');
            $table->string('deskripsi')->nullable();
            $table->boolean('status')->default(true);
            $table->integer('created_by')->nullable()->foreign()->references('id')->on('users');
            $table->integer('updated_by')->nullable()->foreign()->references('id')->on('users');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_matkul_paket_matakuliah');
    }
};
