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
        Schema::create('m_wa_gateway', function (Blueprint $table) {
            $table->id();
            $table->string('url')->unique()->comment('URL WhatsApp Gateway');
            $table->string('id_device')->unique()->comment('Id Device WhatsApp Gateway');
            $table->string('token')->unique()->comment('Token WhatsApp Gateway');
            $table->string('phone')->unique()->comment('Nomor Telepon WhatsApp Gateway');
            $table->string('footer')->unique()->comment('Footer WhatsApp Gateway');
            $table->enum('status', ['aktif', 'nonaktif'])->default('aktif')->comment('Status WhatsApp Gateway');
            $table->enum('konfirmasi_wa', ['aktif', 'nonaktif'])->default('aktif')->comment('Konfirmasi WhatsApp Gateway');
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
        Schema::dropIfExists('m_wa_gateway');
    }
};
