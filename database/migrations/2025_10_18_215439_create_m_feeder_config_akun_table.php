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
        Schema::create('m_feeder_config_akun', function (Blueprint $table) {
            $table->id();
            $table->integer('fakultas_id');
            $table->string('username');
            $table->string('password');
            $table->string('url');
            $table->char('port',10);
            $table->boolean('live');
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
        Schema::dropIfExists('m_feeder_config_akun');
    }
};
