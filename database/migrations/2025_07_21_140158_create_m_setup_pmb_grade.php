<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('m_setup_pmb_grade', function (Blueprint $table) {
            $table->id();
            $table->string('kode')->unique();
            $table->string('grade');
            $table->double('nilai_ujian_minimum');
            $table->double('nilai_ujian_maximum');
            $table->text('catatan');
            $table->boolean('status')->default(false);
            $table->timestamps();
            $table->integer('created_by')->nullable();
            $table->integer('updated_by')->nullable();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('m_setup_pmb_grade');
    }
};
