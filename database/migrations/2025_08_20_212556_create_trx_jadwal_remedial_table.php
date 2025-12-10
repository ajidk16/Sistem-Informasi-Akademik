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
        Schema::create('trx_jadwal_remedial', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('tahun_akademik_id');
            $table->unsignedBigInteger('jadwal_id');
            $table->unsignedBigInteger('fakultas_id');
            $table->unsignedBigInteger('kampus_id');
            $table->unsignedBigInteger('prodi_id');
            $table->unsignedBigInteger('program_id');
            $table->unsignedBigInteger('kurikulum_id')->nullable();
            $table->unsignedBigInteger('kelas_id')->nullable();
            $table->unsignedBigInteger('mk_id');
            $table->unsignedBigInteger('hari_id')->nullable();
            $table->unsignedBigInteger('dosen_id')->nullable();
            $table->unsignedBigInteger('lingkup_kelas_id')->nullable();
            $table->unsignedBigInteger('mode_kuliah_id')->nullable();
            $table->string('mk_kode')->nullable();
            $table->string('nama')->nullable()->comment('Nama Mata kuliah');
            $table->integer('sks')->default(0)->comment('Jumlah SKS Mata Kuliah');
            $table->integer('sks_asli')->default(0)->comment('Jumlah SKS Asli Mata Kuliah');
            $table->date('tanggal_mulai');
            $table->date('tanggal_selesai');
            $table->double('presensi', 8, 2)->default(0)->comment('Presensi Mahasiswa dalam persen');
            $table->double('ujian', 8, 2)->default(0)->comment('Ujian Mahasiswa dalam persen');
            $table->boolean('final')->default(false)->comment('Status Final Jadwal Remedial');
            $table->boolean('gagal')->default(false)->comment('gagal dalam proses Jadwal Remedial');
            $table->string('catatan_gagal')->nullable();
            $table->integer('nilai_gagal')->nullable();
            $table->integer('jumlah_mahasiswa')->nullable();
            $table->integer('kapasitas')->nullable();
            $table->integer('rencana_kehadiran')->nullable();
            $table->integer('kehadiran')->nullable();
            $table->integer('kehadiran_min')->nullable();
            $table->integer('kehadiran_max')->nullable();

            $table->integer('harga_standar')->default(0);
            $table->integer('harga_khusus')->default(0);
            $table->boolean('ada_biaya')->default(false);
            $table->decimal('biaya', 15, 2)->nullable();
            $table->string('nama_biaya')->nullable();
            $table->text('keterangan')->nullable();
            $table->boolean('status')->default(true);
            $table->integer('created_by')->nullable();
            $table->integer('updated_by')->nullable();
            $table->softDeletes();
            $table->timestamps();

            // Foreign keys
            $table->foreign('tahun_akademik_id')
                ->references('id')
                ->on('m_tahun_akademik')
                ->onDelete('cascade');

            $table->foreign('kampus_id')
                ->references('id')
                ->on('m_kampus')
                ->onDelete('cascade');

            $table->foreign('prodi_id')
                ->references('id')
                ->on('m_prodi')
                ->onDelete('cascade');

            $table->foreign('program_id')
                ->references('id')
                ->on('m_program')
                ->onDelete('cascade');

            $table->foreign('kurikulum_id')
                ->references('id')
                ->on('m_kurikulum')
                ->nullOnDelete();

            $table->foreign('kelas_id')
                ->references('id')
                ->on('m_kelas')
                ->nullOnDelete();

            $table->foreign('hari_id')
                ->references('id')
                ->on('m_hari')
                ->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('trx_jadwal_remedial');
    }
};
