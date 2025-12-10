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
        Schema::create('ip_address', function (Blueprint $table) {
            $table->id();
            $table->string('kode')->unique()->comment('Kode IP Address');
            $table->string('ip_address')->unique()->comment('IP Address');
            $table->string('keterangan')->comment('Keterangan Ip Address');
            $table->enum('status', ['aktif', 'nonaktif'])->default('aktif')->comment('Status IP Address');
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
        Schema::dropIfExists('ip_address');
    }
};
