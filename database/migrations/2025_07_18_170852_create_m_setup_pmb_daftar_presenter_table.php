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
        Schema::create('m_setup_pmb_daftar_presenter', function (Blueprint $table) {
            $table->id();
            $table->string('kode');
            $table->string('nama');
            $table->boolean('status')->default(0)->comment('0 = Aktif, 1 = Nonaktif');
            $table->unsignedBigInteger('kampus_id')->comment('Sebagai Relasi pada tabel m_kampus');
            $table->unsignedBigInteger('created_by');
            $table->unsignedBigInteger('updated_by');
            $table->timestamps();
            $table->softDeletes();

            // Indexes
            $table->index('kampus_id');
            $table->index('kode');
            $table->index('status');

            // Foreign Key Constraints
            $table->foreign('kampus_id')
                ->references('id')
                ->on('m_kampus')
                ->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_setup_pmb_daftar_presenter');
    }
};
