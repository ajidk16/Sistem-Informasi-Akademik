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
        Schema::create('m_kampus', function (Blueprint $table) {
            $table->id();
            $table->string('kode')->unique()->comment('Kode Kampus');
            $table->string('nama')->unique()->comment('Nama Kampus');
            $table->string('alamat')->nullable()->comment('Alamat Kampus');
            $table->string('kota')->nullable()->comment('Kota Kampus');
            $table->string('phone')->nullable()->comment('Phone Kampus');
            $table->string('fax')->nullable()->comment('Fax Kampus');
            $table->string('email')->nullable()->comment('Email Kampus');
            $table->string('website')->nullable()->comment('Website Kampus');
            $table->enum('status', ['aktif', 'nonaktif'])->default('aktif')->comment('Status Kampus');
            $table->unsignedBigInteger('created_by')->nullable()->comment('ID User yang membuat');
            $table->unsignedBigInteger('updated_by')->nullable()->comment('ID User yang mengupdate');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_kampus');
    }
};
