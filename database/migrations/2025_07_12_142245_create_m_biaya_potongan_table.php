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
        Schema::create('m_biaya_potongan', function (Blueprint $table) {
            $table->id();
            $table->integer('urutan')->default(0);
            $table->string('nama', 100);
            $table->integer('m_rekening_id')->nullable();
            $table->integer('jenis_transaksi')->comment('0 == Potongan || 1 == Biaya');
            $table->integer('baris')->default(0);
            $table->integer('tampilkan_detail')->default(0)->comment('0 == No || 1 == Yes');
            $table->integer('denda')->default(0)->comment('0 == No || 1 == Yes');
            $table->integer('jumlah_default')->default(0);
            $table->integer('besar_default')->default(0);
            $table->integer('potong_beasiswa')->default(0)->comment('0 == No || 1 == Yes');
            $table->integer('penambahan_bipot')->default(0)->comment('0 == No || 1 == Yes');
            $table->integer('status')->default(1)->comment('0 == Tidak Aktif || 1 == Aktif');
            $table->string('keterangan')->nullable();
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
        Schema::dropIfExists('m_biaya_potongan');
    }
};
