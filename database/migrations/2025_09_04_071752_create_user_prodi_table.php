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
        Schema::create('user_prodi', function (Blueprint $table) {
            $table->integer('user_id');
            $table->integer('prodi_id');
            $table->timestamps();
        });
        Schema::create('user_kampus', function (Blueprint $table) {
            $table->integer('user_id');
            $table->integer('kampus_id');
            $table->timestamps();
        });
         Schema::create('user_fakultas', function (Blueprint $table) {
            $table->integer('user_id');
            $table->integer('fakultas_id');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('user_prodi');
        Schema::dropIfExists('user_kampus');
        Schema::dropIfExists('user_fakultas');
    }
};
