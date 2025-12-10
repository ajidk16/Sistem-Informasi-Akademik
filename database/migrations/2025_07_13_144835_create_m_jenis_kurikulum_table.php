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
        Schema::create('m_jenis_kurikulum', function (Blueprint $table) {
            $table->id();
            $table->char('kode', 32)->comment('Kode Jenis Kurikulum');
            $table->integer('prodi_id')->comment('ID Program Studi');

            $table->string('nama', 128)->comment('Nama Jenis Kurikulum');
            $table->boolean('status')->default(true)->comment('Status Jenis Kurikulum');
            $table->integer('created_by')->nullable()->comment('ID User yang membuat');
            $table->integer('updated_by')->nullable()->comment('ID User yang mengubah');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_jenis_kurikulum');
    }
};
