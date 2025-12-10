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
        Schema::create('m_biodata', function (Blueprint $table) {
            $table->id();
            $table->char('nik', 36)->nullable();
            $table->char('nokk', 36)->nullable();
            $table->char('sim', 36)->nullable();
            $table->char('npwp', 36)->nullable();
            $table->char('kps', 36)->nullable();
            $table->char('vaksinasi', 36)->nullable();
            $table->char('nama_panggilan', 36)->nullable();
            $table->char('status_pernikahan', 36)->nullable();
            $table->string('nama', 100)->nullable();
            $table->string('email', 255)->nullable();
            $table->char('whatsapp', 36)->nullable();
            $table->date('tanggal_lahir')->nullable();
            $table->integer('agama_id')->nullable();
            $table->char('jenis_kelamin', 10)->nullable();
            $table->integer('berat_badan')->nullable();
            $table->char('gol_darah', 10)->nullable();
            $table->char('ukuran_baju', 36)->nullable();
            $table->integer('tinggi_badan')->nullable();
            $table->char('status_sipil', 36)->nullable();
            $table->string('tempat_lahir', 255)->nullable();
            $table->integer('negara_id')->nullable();
            $table->text('alamat')->nullable();
            $table->char('suku', 125)->nullable();
            $table->char('rw', 10)->nullable();
            $table->char('rt', 10)->nullable();
            $table->string('dusun', 255)->nullable();
            $table->string('kelurahan', 255)->nullable();
            $table->char('kode_pos', 10)->nullable();
            $table->string('kecamatan', 255)->nullable();
            $table->char('kode_wilayah', 36)->nullable();
            $table->char('kota', 36)->nullable();
            $table->char('provinsi', 36)->nullable();
            $table->char('ukuran_almamater', 36)->nullable();
            $table->integer('created_by')->nullable();
            $table->integer('updated_by')->nullable();
            $table->timestamps();
        });

        Schema::create('pmb_formulir', function (Blueprint $table) {
            $table->id();
            $table->char('noaplikan', 36)->nullable();
            $table->char('setup_pmb_formulir_id', 36)->nullable();
            $table->string('nama', 255)->nullable();
            $table->char('nopmb', 36)->nullable();
            $table->bigInteger('jenis_pendaftar_id')->nullable();
            $table->integer('sumber_biaya_studi_id')->nullable();
            $table->integer('jenis_pembiayaan_id')->nullable()->comment('Nullable');
            $table->integer('pendidikan_terakhir_id')->nullable();
            $table->integer('jalur_masuk_id')->nullable();
            $table->integer('jenis_sekolah_id')->nullable();
            $table->integer('sekolah_id')->nullable();
            $table->integer('jurusan_sekolah_id')->nullable();
            $table->integer('sumber_informasi_id')->nullable();

            $table->char('nisn', 36)->nullable();
            $table->char('tahun_lulus', 36)->nullable();
            $table->string('alamat_sekolah', 255)->nullable();
            $table->integer('kampus_id')->nullable();
            $table->integer('program_id')->nullable();
            $table->integer('prodi_id')->nullable();
            $table->integer('kelompok_id')->nullable();
            $table->unsignedBigInteger('biodata_id')->nullable();
            $table->foreign('biodata_id')->references('id')->on('m_biodata');
            $table->integer('created_by')->nullable();
            $table->integer('updated_by')->nullable();
            $table->timestamps();
        });

        Schema::create('m_biodata_menetap', function (Blueprint $table) {
            $table->id();
            $table->integer('jenis_tempat_tinggal_id')->nullable();
            $table->integer('alat_transportasi_id')->nullable();
            $table->char('nomor_kendaraan', 10)->nullable();
            $table->integer('jarak_dari_kampus')->nullable();
            $table->string('alamat', 255)->nullable();
            $table->char('rt', 10)->nullable();
            $table->char('rw', 10)->nullable();
            $table->unsignedBigInteger('biodata_id')->nullable();
            $table->integer('created_by')->nullable();
            $table->integer('updated_by')->nullable();
            $table->timestamps();
        });

        Schema::create('m_biodata_pendukung', function (Blueprint $table) {
            $table->id();
            $table->char('no_pokok_wajib_pajak', 36)->nullable();
            $table->char('no_sim', 36)->nullable();
            $table->char('no_kps', 36)->nullable();
            $table->char('no_kip', 36)->nullable();
            $table->unsignedBigInteger('biodata_id')->nullable();
            $table->foreign('biodata_id')->references('id')->on('m_biodata');
            $table->integer('created_by')->nullable();
            $table->integer('updated_by')->nullable();
            $table->timestamps();
        });

        Schema::create('m_biodata_orang_tua', function (Blueprint $table) {
            $table->id();
            $table->char('ayah_nama', 36)->nullable();
            $table->char('ayah_nik', 36)->nullable();
            $table->string('ayah_tempat_lahir', 125)->nullable();
            $table->date('ayah_tanggal_lahir')->nullable();
            $table->integer('ayah_agama_id')->nullable();
            $table->integer('ayah_pendidikan_id')->nullable();
            $table->integer('ayah_pekerjaan_id')->nullable();
            $table->integer('ayah_penghasilan_id')->nullable();
            $table->boolean('ayah_status_hidup')->nullable();
            $table->string('ibu_nama', 255)->nullable();
            $table->string('ibu_nik', 255)->nullable();
            $table->string('ibu_tempat_lahir', 125)->nullable();
            $table->date('ibu_tanggal_lahir')->nullable();
            $table->integer('ibu_agama_id')->nullable();
            $table->integer('ibu_pendidikan_id')->nullable();
            $table->integer('ibu_pekerjaan_id')->nullable();
            $table->integer('ibu_penghasilan_id')->nullable();
            $table->boolean('ibu_status_hidup')->nullable();
            $table->char('nomor_wa', 36)->nullable();
            $table->char('telepon', 36)->nullable();
            $table->char('handphone', 22)->nullable();
            $table->string('email', 255)->nullable();
            $table->string('alamat', 255)->nullable();
            $table->char('rt', 10)->nullable();
            $table->char('rw', 10)->nullable();
            $table->char('kelurahan', 36)->nullable();
            $table->string('kecamatan', 255)->nullable();
            $table->string('kota', 255)->nullable();
            $table->string('provinsi', 255)->nullable();
            $table->string('negara', 255)->nullable();
            $table->char('kode_pos', 36)->nullable();
            $table->unsignedBigInteger('biodata_id')->nullable();
            $table->foreign('biodata_id')->references('id')->on('m_biodata');
            $table->integer('created_by')->nullable();
            $table->integer('updated_by')->nullable();
            $table->timestamps();
        });

        Schema::create('m_biodata_pekerjaan', function (Blueprint $table) {
            $table->id();
            $table->string('nama_perusahaan', 255)->nullable();
            $table->string('alamat_perusahaan', 255)->nullable();
            $table->char('telepon_perusahaan', 36)->nullable();
            $table->char('janatan', 36)->nullable();
            $table->unsignedBigInteger('biodata_id')->nullable();
            $table->foreign('biodata_id')->references('id')->on('m_biodata');
            $table->integer('created_by')->nullable();
            $table->integer('updated_by')->nullable();
            $table->timestamps();
        });
        Schema::create('trx_transaksi', function (Blueprint $table) {
            $table->id();
            $table->string('code')->unique();
            $table->unsignedBigInteger('formulir_pmb_id');
            $table->string('jenis');
            $table->unsignedBigInteger('user_id');
            $table->string('username');
            $table->date('tanggal');
            $table->string('status')->default('pending');
            $table->unsignedBigInteger('created_by');
            $table->unsignedBigInteger('updated_by');
            $table->timestamps();
        });

        Schema::create('trx_transaksi_details', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('transaksi_id');
            $table->unsignedBigInteger('bipot_id');
            $table->integer('qty')->default(1);
            $table->decimal('jumlah', 15, 2);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_biodata_pekerjaan');
        Schema::dropIfExists('m_biodata_orang_tua');
        Schema::dropIfExists('m_biodata_pendukung');
        Schema::dropIfExists('m_biodata_menetap');
        Schema::dropIfExists('pmb_formulir');
        Schema::dropIfExists('m_biodata');
        Schema::dropIfExists('trx_transaksi_details');
        Schema::dropIfExists('trx_transaksi');
    }
};
