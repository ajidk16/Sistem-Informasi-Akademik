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
        Schema::create('trx_pembayaran_details', function (Blueprint $table) {
            $table->id();
            $table->integer('trx_pembayaran_id')->comment('ID Transaksi Pembayaran');
            $table->integer('bipot_mahasiswa_id')->comment('relasi trx_bipot_mahasiswa ID');
            $table->integer('bipot_id')->comment('relasi m_biaya_potongan ID');
            $table->integer('jumlah')->default(0)->comment('Jumlah Pembayaran');
            $table->string('tambahan_nama', 255)->nullable();
            $table->string('catatan', 255)->nullable();
            $table->integer('status');
            $table->softDeletes();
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
        Schema::dropIfExists('trx_pembayaran_details');
    }
};
