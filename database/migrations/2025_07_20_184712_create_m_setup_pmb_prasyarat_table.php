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
        Schema::create('m_setup_pmb_prasyarat', function (Blueprint $table) {
            $table->id();
            $table->string('urutan');
            $table->string('nama');
            $table->boolean('status_ada_script');
            $table->text('script');
            $table->boolean('status');
            $table->text('keterangan');
            $table->timestamps();
            $table->unsignedBigInteger('created_by')->comment('ID User yang membuat');
            $table->unsignedBigInteger('updated_by')->comment('ID User yang mengupdate');
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('m_setup_pmb_prasyarat');
    }
};
