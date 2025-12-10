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
        Schema::create('m_biaya_beasiswa', function (Blueprint $table) {
            $table->id();
            $table->char('grade_ipk', 2)->comment('Grade IPK');
            $table->decimal('ipk_min', 10, 2)->comment('Ipk Minimum');
            $table->decimal('ipk_max', 10, 2)->comment('Ipk Maksimum');
            $table->integer('sks_min')->comment('Sks Minimum');
            $table->string('keterangan', 255)->nullable()->comment('Keterangan');
            $table->integer('status')->default(1)->comment('Status: 1=Aktif, 0=Non Aktif');
            $table->integer('created_by')->nullable()->comment('Dibuat Oleh');
            $table->integer('updated_by')->nullable()->comment('Diubah Oleh');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_biaya_beasiswa');
    }
};
