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
        Schema::create('m_payment_gateway', function (Blueprint $table) {
            $table->id();
            $table->string('name')->nullable()->comment('Nama Payment Gateway');
            $table->string('kode')->nullable()->comment('Kode Payment Gateway');
            $table->string('type')->nullable()->comment('Type Payment Gateway');
            $table->string('url')->nullable()->comment('Url Payment Gateway');
            $table->string('merchant_id')->nullable()->comment('Merchan Payment Gateway');
            $table->string('server_key')->nullable()->comment('Server Key Payment Gateway');
            $table->string('client_key')->nullable()->comment('Merchan Payment Gateway');
            $table->string('keterangan')->nullable()->comment('Keterangan Payment Gateway');
            $table->integer('kampus_id')->comment('Kampus Payment Gateway');
            $table->enum('status', ['aktif', 'nonaktif'])->default('aktif')->comment('Status Aktif Payment Gateway');
            $table->string('created_by')->nullable()->comment('User yang membuat Payment Gateway');
            $table->string('updated_by')->nullable()->comment('User yang mengubah Payment Gateway');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('m_payment_gateway');
    }
};
