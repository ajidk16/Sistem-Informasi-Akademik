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
        Schema::create('m_prodi', function (Blueprint $table) {
            $table->id();
            $table->string('kode_prodi', 10)->unique()->comment('Kode Program Studi');
            $table->string('nama_prodi')->comment('Nama Program Studi');
            $table->unsignedBigInteger('fakultas_id')->comment('ID Fakultas');
            $table->string('nama_inggris')->nullable()->comment('Nama Program Studi dalam Bahasa Inggris');
            $table->enum('jenjang', ['D1', 'D2', 'D3', 'D4', 'S1', 'S2', 'S3'])->comment('Jenjang Pendidikan');
            $table->string('gelar', 20)->nullable()->comment('Gelar Lulusan');
            $table->string('format_nim', 50)->nullable()->comment('Format NIM Program Studi');
            $table->string('format_ijazah', 50)->nullable()->comment('Format Ijazah');
            $table->string('file_ijazah', 100)->nullable()->comment('File Template Ijazah');
            $table->string('format_sk', 50)->nullable()->comment('Format SK');
            $table->string('format_no_surat_jurusan', 50)->nullable()->comment('Format No Surat Jurusan');
            $table->boolean('gunakan_nim_sementara')->default(false)->comment('Gunakan NIM Sementara');
            $table->string('dapat_pindah_ke_prodi')->nullable()->comment('Dapat Pindah ke Prodi');
            $table->string('nama_sesi', 50)->default('Semester')->comment('Nama Sesi');
            $table->boolean('cek_prasyarat')->default(false)->comment('Cek Prasyarat');
            $table->integer('total_sks_lulus')->default(0)->comment('Total SKS Lulus');
            $table->integer('default_sks')->default(0)->comment('Default SKS');
            $table->integer('default_jumlah_kehadiran')->default(16)->comment('Default Jumlah Kehadiran');
            $table->string('kode_prodi_dikti', 20)->nullable()->comment('Kode Prodi DIKTI');
            $table->integer('pajak_honor_dosen')->default(10)->comment('Pajak Honor Dosen (%)');
            $table->boolean('tidak_aktif')->default(false)->comment('Status Tidak Aktif');
            $table->string('nama_pejabat')->nullable()->comment('Nama Pejabat');
            $table->string('nama_jabatan')->nullable()->comment('Nama Jabatan');
            $table->integer('normal_studi')->default(0)->comment('Normal Studi (Sesi/Semester)');
            $table->integer('batas_studi')->default(0)->comment('Batas Studi (Sesi/Semester)');
            $table->integer('jml_sesi_tahun')->default(0)->comment('Jumlah Sesi per Tahun');
            $table->string('no_sk_dikti')->nullable()->comment('No SK DIKTI');
            $table->date('tanggal_sk_dikti')->nullable()->comment('Tanggal SK DIKTI');
            $table->string('no_sk_ban')->nullable()->comment('No SK BAN');
            $table->date('tanggal_sk_ban')->nullable()->comment('Tanggal SK BAN');
            $table->string('akreditasi', 10)->nullable()->comment('Akreditasi');
            $table->enum('status', ['aktif', 'nonaktif'])->default('aktif')->comment('Status Program Studi');
            $table->integer('created_by')->nullable()->comment('ID User yang membuat data');
            $table->integer('updated_by')->nullable()->comment('ID User yang mengubah data');
            $table->timestamps();

            // Foreign key constraint
            $table->foreign('fakultas_id')->references('id')->on('m_fakultas')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_prodi');
    }
};
