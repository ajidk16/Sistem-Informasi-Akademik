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
        Schema::create('m_biodata_asal_perguruan_tinggi', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('biodata_id');
            $table->integer('asal_pt_id')->nullable();
            $table->integer('prodi_id')->nullable();
            $table->string('tahun_lulus')->nullable();
            $table->string('no_sk_pindahan')->nullable();
            $table->date('tanggal_sk_pindahan')->nullable();
            $table->string('ipk')->nullable();
            $table->string('jumlah_transfer_sks')->nullable();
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
        Schema::dropIfExists('m_biodata_asal_perguruan_tinggi');
    }
};
