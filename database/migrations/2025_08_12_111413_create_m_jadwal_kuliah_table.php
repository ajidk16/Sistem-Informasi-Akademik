<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('m_jadwal_kuliah', function (Blueprint $table) {
            // Primary Key
            $table->id(); // INTEGER NOT NULL AUTO_INCREMENT UNIQUE, PRIMARY KEY

            // Foreign Keys (asumsikan semua adalah ID dari tabel lain)
            $table->unsignedBigInteger('fakultas_id')->nullable();
            $table->unsignedBigInteger('tahun_akademik_id')->nullable();
            $table->unsignedBigInteger('kurikulum_id')->nullable();
            $table->unsignedBigInteger('prodi_id')->nullable();
            $table->unsignedBigInteger('program_id')->nullable();
            $table->unsignedBigInteger('kampus_id')->nullable();
            $table->unsignedBigInteger('kelas_id')->nullable();
            $table->unsignedBigInteger('lingkup_kelas_id')->nullable();
            $table->unsignedBigInteger('mode_kuliah_id')->nullable();
            $table->unsignedBigInteger('matakuliah_id')->nullable();
            $table->unsignedBigInteger('jenis_jadwal_id')->nullable();
            $table->unsignedBigInteger('ruang_id')->nullable();
            $table->unsignedBigInteger('dosen_id')->nullable();
            $table->unsignedBigInteger('hari_id')->nullable();

            // Detail Jadwal
            $table->integer('kapasitas')->nullable();
            $table->string('mk_kode', 36)->nullable();
            $table->string('nama')->nullable();
            $table->time('jam_mulai')->nullable();
            $table->time('jam_selesai')->nullable();
            $table->date('tanggal_mulai')->nullable();
            $table->date('tanggal_selesai')->nullable();
            $table->integer('sks')->nullable();

            // Aturan dan Status Kehadiran
            $table->integer('rencana_kehadiran')->nullable();
            $table->integer('kehadiran')->nullable();
            $table->integer('kehadiran_min')->nullable();
            $table->integer('kehadiran_max')->nullable();
            $table->integer('jumlah_mahasiswa')->nullable();

            // penilaian
            $table->date('tanggal_uts_mulai')->nullable();
            $table->date('tanggal_uts_selesai')->nullable();
            $table->date('tanggal_uas_mulai')->nullable();
            $table->date('tanggal_uas_selesai')->nullable();
            $table->string('tugas_mandiri', 125)->nullable();
            $table->string('tugas1', 125)->nullable();
            $table->string('tugas2', 125)->nullable();
            $table->string('tugas3', 125)->nullable();
            $table->string('tugas4', 125)->nullable();
            $table->string('tugas5', 125)->nullable();
            $table->string('presensi', 125)->nullable();
            $table->string('uts', 125)->nullable();
            $table->string('uas', 125)->nullable();

            // Administrasi dan Biaya
            $table->boolean('biaya_khusus')->nullable();
            $table->integer('biaya')->nullable();
            $table->string('nama_biaya')->nullable();

            // Flags (Boolean)
            $table->boolean('final_dosen')->nullable();
            $table->boolean('ada_response')->nullable();
            $table->boolean('tampilkan_jadwal')->nullable();
            $table->boolean('final')->nullable();
            $table->boolean('remedial_her')->nullable();
            $table->boolean('nonaktif_jadwal')->nullable();
            $table->boolean('status')->nullable();

            // User Stamps & Timestamps
            $table->unsignedBigInteger('created_by')->nullable();
            $table->unsignedBigInteger('updated_by')->nullable();
            $table->timestamps(); // Menambahkan created_at dan updated_at
            $table->softDeletes(); // Menambahkan deleted_at
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('m_jadwal_kuliah');
    }
};
