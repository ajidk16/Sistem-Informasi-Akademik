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
        Schema::create('m_google_recaptcha', function (Blueprint $table) {
            $table->id();
            $table->string('url')->unique()->comment('Site Key Google reCAPTCHA');
            $table->string('site_key')->unique()->comment('Site Key Google reCAPTCHA');
            $table->string('secret_key')->unique()->comment('Secret Key Google reCAPTCHA');
            $table->enum('status', ['aktif', 'nonaktif'])->default('aktif')->comment('Status Google reCAPTCHA');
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
        Schema::dropIfExists('m_google_recaptcha');
    }
};
