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
        Schema::create('m_fakultas', function (Blueprint $table) {
            $table->id();
            $table->char('kode_fakultas', 10)->unique()->comment('Kode Fakultas');
            $table->string('nama_fakultas')->comment('Nama Fakultas');
            $table->string('nama_institusi')->comment('Nama Institusi');
            $table->string('pejabat_fakultas')->nullable()->comment('Pejabat Fakultas');
            $table->string('nama_jabatan')->nullable()->comment('Nama Jabatan');
            $table->enum('status', ['aktif', 'nonaktif'])->default('aktif')->comment('Status Fakultas');
            $table->integer('created_by')->nullable()->comment('ID User yang membuat data');
            $table->integer('updated_by')->nullable()->comment('ID User yang mengubah data');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_fakultas');
    }
};
