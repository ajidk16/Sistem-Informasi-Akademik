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
        Schema::create('m_tahun_akademik', function (Blueprint $table) {
            $table->id();

            // Program Studi dan Program Pendidikan
            $table->unsignedBigInteger('prodi_id')->comment('ID Program Studi');
            $table->unsignedBigInteger('program_id')->comment('ID Program Pendidikan');

            // Tahun Akademik dan Nama
            $table->string('tahun', 20)->comment('Tahun Akademik (contoh: 20242)');
            $table->string('nama_tahun_akademik', 100)->comment('Nama Tahun Akademik (contoh: 2024/2025 Genap)');

            // Waktu KRS (Kartu Rencana Studi)
            $table->date('waktu_krs_mulai')->comment('Tanggal Mulai KRS');
            $table->date('waktu_krs_selesai')->comment('Tanggal Selesai KRS');

            // KRS Online
            $table->date('krs_online_mulai')->comment('Tanggal Mulai KRS Online');
            $table->date('krs_online_selesai')->comment('Tanggal Selesai KRS Online');

            // Waktu Ubah KRS
            $table->date('waktu_ubah_krs_mulai')->comment('Tanggal Mulai Ubah KRS');
            $table->date('waktu_ubah_krs_selesai')->comment('Tanggal Selesai Ubah KRS');

            // Waktu Kuliah
            $table->date('waktu_kuliah_mulai')->comment('Tanggal Mulai Kuliah');
            $table->date('waktu_kuliah_selesai')->comment('Tanggal Selesai Kuliah');

            // Waktu Bayar
            $table->date('waktu_bayar_mulai')->comment('Tanggal Mulai Pembayaran');
            $table->date('waktu_bayar_selesai')->comment('Tanggal Selesai Pembayaran');

            // Waktu UTS (Ujian Tengah Semester)
            $table->date('waktu_uts_mulai')->comment('Tanggal Mulai UTS');
            $table->date('waktu_uts_selesai')->comment('Tanggal Selesai UTS');

            // Waktu UAS (Ujian Akhir Semester)
            $table->date('waktu_uas_mulai')->comment('Tanggal Mulai UAS');
            $table->date('waktu_uas_selesai')->comment('Tanggal Selesai UAS');

            // Set Cuti
            $table->date('set_cuti')->comment('Tanggal Set Cuti');

            // Tanggal Nilai
            $table->date('tanggal_nilai')->comment('Tanggal Input Nilai');

            // Catatan
            $table->text('catatan')->nullable()->comment('Catatan Tahun Akademik');

            // Status Boolean Fields
            $table->boolean('termasuk_semester_pendek')->default(false)->comment('Termasuk Semester Pendek? (1=Ya, 0=Tidak)');
            $table->boolean('ada_bipot')->default(false)->comment('Ada Bipot? (1=Ya, 0=Tidak)');
            $table->boolean('ada_calon_mahasiswa')->default(false)->comment('Ada Calon Mahasiswa? (1=Ya, 0=Tidak)');
            $table->boolean('status')->default(false)->comment('Aktif? (1=Ya, 0=Tidak)');

            $table->integer('created_by')->nullable()->comment('ID Pengguna yang membuat');
            $table->integer('updated_by')->nullable()->comment('ID Pengguna yang mengubah');
            $table->timestamps();

            // Foreign key constraints
            $table->foreign('prodi_id')->references('id')->on('m_prodi')->onDelete('cascade');
            $table->foreign('program_id')->references('id')->on('m_program')->onDelete('cascade');

            // Indexes
            $table->index(['prodi_id', 'program_id']);
            $table->index('tahun');
            $table->index('status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_tahun_akademik');
    }
};
