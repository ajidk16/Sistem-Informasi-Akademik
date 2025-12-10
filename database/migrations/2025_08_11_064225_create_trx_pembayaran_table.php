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
        Schema::create('trx_pembayaran', function (Blueprint $table) {
            $table->id();
            $table->char('no_trx', 36);
            $table->integer('formulir_pmb_id')->nullable()->comment('ID Formulir PMB');
            $table->integer('kampus_id')->nullable()->comment('ID Kampus');
            $table->char('tahun_id', 10)->nullable()->comment('ID Tahun Akademik');
            $table->char('rekening_id', 36)->nullable()->comment('ID Rekening Kampus');
            $table->char('mahasiswa_id', 36)->nullable()->comment('ID Mahasiswa');
            $table->char('pmb_id', 36)->nullable()->comment('ID PMB');
            $table->text('file')->nullable()->comment('File Bukti Pembayaran');
            $table->date('tanggal')->nullable()->comment('Tanggal Pembayaran');
            $table->integer('jumlah')->nullable()->default(0)->comment('Jumlah Pembayaran');
            $table->enum('status', ['batal', 'pending', 'success'])->default('batal')->comment('Status Pembayaran');
            $table->text('keterangan')->nullable()->comment('Keterangan Pembayaran');
            $table->integer('print');
            $table->integer('created_by')->nullable()->comment('ID User yang membuat');
            $table->integer('updated_by')->nullable()->comment('ID User yang mengubah');
            $table->char('metode_pembayaran', 36)->nullable()->comment('Metode Pembayaran');
            $table->char('snap_token', 100)->nullable()->comment('Snap Token Midtrans');
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('trx_pembayaran');
    }
};
