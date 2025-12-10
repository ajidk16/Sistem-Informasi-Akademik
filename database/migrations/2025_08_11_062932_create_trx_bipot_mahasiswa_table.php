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
        Schema::create('trx_bipot_mahasiswa', function (Blueprint $table) {
            $table->id();
            $table->integer('kampus_id');
            $table->integer('print')->nullable()->default(0);
            $table->char('pmb_id', 36)->nullable();
            $table->char('mahasiswa_id', 36)->nullable();
            $table->char('tahun_id', 10)->nullable();
            $table->integer('bipot_detail_id')->comment('ID M Bipot Mahasiswa Detail')->nullable();
            $table->integer('bipot_id')->comment('ID M Bipot')->nullable();
            $table->string('tambahan_nama', 255)->nullable();
            $table->integer('urut');
            $table->char('trx_kode', 36);
            $table->integer('jumlah')->default;
            $table->integer('nominal')->default(0)->comment('Nominal');
            $table->integer('bayar')->default(0)->comment('Jumlah yang sudah dibayar');
            $table->boolean('dispensasi')->default(false);
            $table->char('nomor_dispensasi', 36)->nullable();
            $table->string('catatan', 255)->nullable();
            $table->boolean('draf')->default(false);
            $table->softDeletes();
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
        Schema::dropIfExists('trx_bipot_mahasiswa');
    }
};
