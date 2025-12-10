<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('m_setup_pmb_sumber_informasi', function (Blueprint $table) {
            $table->id();
            $table->string('kode');
            $table->string('nama');
            $table->text('catatan');
            $table->boolean('status')->default(false);
            $table->unsignedBigInteger('created_by')->nullable()->comment('ID User yang membuat');
            $table->unsignedBigInteger('updated_by')->nullable()->comment('ID User yang mengupdate');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('m_setup_pmb_sumber_informasi');
    }
};
