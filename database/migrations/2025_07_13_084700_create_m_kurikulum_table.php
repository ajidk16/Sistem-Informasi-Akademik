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
        Schema::create('m_kurikulum', function (Blueprint $table) {
            $table->id();

            $table->string('kode', 32);
            $table->string('sk', 64)->nullable();
            $table->string('nama', 128);
            $table->integer('tahun_akademik_id')->comment('ID Tahun Akademik');
            $table->string('nama_sesi', 32);
            $table->integer('jml_sesi')->default(0);
            $table->string('sks_wajib', 32)->nullable();
            $table->string('sks_pilihan', 32)->nullable();
            $table->integer('total_sks')->default(0);
            $table->boolean('status')->default(true);
            $table->boolean('finalisasi_oleh_dosen')->default(false);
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
        Schema::dropIfExists('m_kurikulum');
    }
};
