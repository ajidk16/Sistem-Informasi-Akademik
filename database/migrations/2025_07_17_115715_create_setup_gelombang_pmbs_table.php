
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
        Schema::dropIfExists('m_setup_pmb_gelombang');

        Schema::create('m_setup_pmb_gelombang', function (Blueprint $table) {
            $table->id();
            $table->string('kode', 255);
            $table->string('nama', 255);
            $table->integer('urutan');
            $table->string('format_no_sk', 255);
            $table->string('format_no_aplikan', 255);
            $table->integer('digit_no_aplikan');
            $table->string('format_no_pendaftaran', 255);
            $table->integer('digit_no_pendaftaran');
            $table->text('materi_sk');
            $table->date('tgl_mulai');
            $table->date('tgl_selesai');
            $table->date('tgl_mulai_usm');
            $table->date('tgl_selesai_usm');
            $table->date('tgl_mulai_wawancara');
            $table->date('tgl_selesai_wawancara');
            $table->date('tgl_mulai_registrasi_ulang');
            $table->date('tgl_selesai_registrasi_ulang');
            $table->date('tgl_pra_pkk');
            $table->date('tgl_krs');
            $table->date('tgl_bimbingan_akademik');
            $table->date('tgl_perkuliahan');
            $table->year('tahun');
            $table->boolean('status')->default(false);
            $table->integer('created_by')->nullable()->comment('ID of the user who created the record');
            $table->integer('updated_by')->nullable()->comment('ID of the user who last updated the record');
            $table->timestamps();
            $table->softDeletes();

            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_setup_pmb_gelombang');
    }
};
