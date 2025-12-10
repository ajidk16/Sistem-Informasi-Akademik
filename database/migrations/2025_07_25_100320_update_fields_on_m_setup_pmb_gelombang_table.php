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
        Schema::table('m_setup_pmb_gelombang', function (Blueprint $table) {
            // Hapus kolom yang tidak ada di daftar baru
            $dropColumns = [
                'tgl_mulai',
                'tgl_selesai',
                'tgl_mulai_usm',
                'tgl_selesai_usm',
                'tgl_mulai_wawancara',
                'tgl_selesai_wawancara',
                'tgl_mulai_registrasi_ulang',
                'tgl_selesai_registrasi_ulang',
            ];
            foreach ($dropColumns as $col) {
                if (Schema::hasColumn('m_setup_pmb_gelombang', $col)) {
                    $table->dropColumn($col);
                }
            }

            // Tambah kolom jika belum ada
            if (! Schema::hasColumn('m_setup_pmb_gelombang', 'tahun')) {
                $table->year('tahun')->nullable();
            }
            if (! Schema::hasColumn('m_setup_pmb_gelombang', 'tgl_pmb_from')) {
                $table->date('tgl_pmb_from')->nullable();
            }
            if (! Schema::hasColumn('m_setup_pmb_gelombang', 'tgl_pmb_to')) {
                $table->date('tgl_pmb_to')->nullable();
            }
            if (! Schema::hasColumn('m_setup_pmb_gelombang', 'tgl_usm_from')) {
                $table->date('tgl_usm_from')->nullable();
            }
            if (! Schema::hasColumn('m_setup_pmb_gelombang', 'tgl_usm_to')) {
                $table->date('tgl_usm_to')->nullable();
            }
            if (! Schema::hasColumn('m_setup_pmb_gelombang', 'tgl_registrasi_from')) {
                $table->date('tgl_registrasi_from')->nullable();
            }
            if (! Schema::hasColumn('m_setup_pmb_gelombang', 'tgl_registrasi_to')) {
                $table->date('tgl_registrasi_to')->nullable();
            }
            if (! Schema::hasColumn('m_setup_pmb_gelombang', 'tgl_pembayaran_from')) {
                $table->date('tgl_pembayaran_from')->nullable();
            }
            if (! Schema::hasColumn('m_setup_pmb_gelombang', 'tgl_pembayaran_to')) {
                $table->date('tgl_pembayaran_to')->nullable();
            }
            if (! Schema::hasColumn('m_setup_pmb_gelombang', 'tgl_pra_pkk')) {
                $table->date('tgl_pra_pkk')->nullable();
            }
            if (! Schema::hasColumn('m_setup_pmb_gelombang', 'tgl_krs')) {
                $table->date('tgl_krs')->nullable();
            }
            if (! Schema::hasColumn('m_setup_pmb_gelombang', 'tgl_bimbingan_akademik')) {
                $table->date('tgl_bimbingan_akademik')->nullable();
            }
            if (! Schema::hasColumn('m_setup_pmb_gelombang', 'tgl_perkuliahan')) {
                $table->date('tgl_perkuliahan')->nullable();
            }
            if (! Schema::hasColumn('m_setup_pmb_gelombang', 'status')) {
                $table->boolean('status')->default(false);
            }
            if (! Schema::hasColumn('m_setup_pmb_gelombang', 'query_script')) {
                $table->text('query_script')->nullable();
            }
            if (! Schema::hasColumn('m_setup_pmb_gelombang', 'materi_sk')) {
                $table->text('materi_sk')->nullable();
            }
            if (! Schema::hasColumn('m_setup_pmb_gelombang', 'format_no_sk')) {
                $table->string('format_no_sk', 255)->nullable();
            }
            if (! Schema::hasColumn('m_setup_pmb_gelombang', 'format_no_aplikan')) {
                $table->string('format_no_aplikan', 255)->nullable();
            }
            if (! Schema::hasColumn('m_setup_pmb_gelombang', 'format_no_pendaftaran')) {
                $table->string('format_no_pendaftaran', 255)->nullable();
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Tidak semua perubahan bisa di-rollback otomatis, tambahkan sesuai kebutuhan
    }
};
