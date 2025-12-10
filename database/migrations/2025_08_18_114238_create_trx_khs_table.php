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
        Schema::create('trx_khs', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('tahun_akademik_id');
            $table->unsignedBigInteger('fakultas_id');
            $table->unsignedBigInteger('program_id');
            $table->unsignedBigInteger('prodi_id');
            $table->unsignedBigInteger('mahasiswa_id');
            $table->unsignedBigInteger('status_mahasiswa_id');
            $table->unsignedBigInteger('status_kelompok_id');
            $table->unsignedBigInteger('sesi')->default(0);
            $table->unsignedBigInteger('maxsks')->default(0);
            $table->unsignedBigInteger('sks')->default(0);
            $table->unsignedBigInteger('sks_setara')->default(0);
            $table->unsignedBigInteger('jumlah_sks')->default(0);
            $table->unsignedBigInteger('total_sks')->default(0);
            $table->unsignedBigInteger('jumlah_mk')->default(0);
            $table->unsignedBigInteger('jumlah_mk_setara')->default(0);
            $table->unsignedBigInteger('jumlah_mk_semester')->default(0);
            $table->unsignedBigInteger('total_mk')->default(0);
            $table->double('ips');
            $table->double('ipk');
            $table->unsignedBigInteger('bipot_id')->default(0);
            $table->unsignedBigInteger('biaya')->default(0);
            $table->unsignedBigInteger('potongan')->default(0);
            $table->unsignedBigInteger('bayar')->default(0);
            $table->unsignedBigInteger('tarik')->default(0);
            $table->unsignedBigInteger('jumlah_lain')->default(0);
            $table->unsignedBigInteger('cetak_krs')->default(0);
            $table->unsignedBigInteger('cetak')->default(0);
            $table->unsignedBigInteger('cetak_uts')->default(0);
            $table->unsignedBigInteger('cetak_uas')->default(0);
            $table->string('keterangan')->nullable();
            $table->unsignedBigInteger('created_by')->nullable();
            $table->unsignedBigInteger('updated_by')->nullable();
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('trx_khs');
    }
};
