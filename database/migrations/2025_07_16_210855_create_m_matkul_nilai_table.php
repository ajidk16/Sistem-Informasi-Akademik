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
        Schema::create('m_matkul_nilai', function (Blueprint $table) {
            $table->id();
            $table->char('nilai', 10)->nullable();
            $table->double('bobot', 12, 2)->default(0);
            $table->boolean('lulus')->default(true);
            $table->double('nilai_min')->default(0);
            $table->double('nilai_max')->default(0);
            $table->boolean('hitung_ipk')->default(true);
            $table->boolean('remedial')->default(false);
            $table->string('keterangan')->nullable();
            $table->boolean('status')->default(true);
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
        Schema::dropIfExists('m_matkul_nilai');
    }
};
