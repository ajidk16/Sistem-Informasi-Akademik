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
        Schema::create('universitas', function (Blueprint $table) {
            $table->id();
            $table->char('kode_universitas', 10)->unique();
            $table->string('kode_perguruan_tinggi', 100);
            $table->string('name');
            $table->string('yayasan');
            $table->date('tanggal_berdiri');
            $table->string('alamat')->nullable();
            $table->string('kota')->nullable();
            $table->string('kode_pos')->nullable();
            $table->string('phone')->nullable();
            $table->string('fax')->nullable();
            $table->string('email')->nullable();
            $table->string('website')->nullable();
            $table->string('no_akta')->nullable();
            $table->date('tanggal_akta')->nullable();
            $table->string('no_pengesahan')->nullable();
            $table->string('logo')->nullable();
            $table->enum('status', ['aktif', 'nonaktif'])->default('aktif'); // aktif, nonaktif
            $table->integer('created_by')->nullable();
            $table->integer('updated_by')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('universitas');
    }
};
