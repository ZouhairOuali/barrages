<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;


return new class extends Migration
{
public function up(): void
{
    Schema::create('barrages', function (Blueprint $table) {
        $table->id();
        $table->string('nom');
        $table->string('localisation');
        $table->decimal('capacite', 10, 2)->nullable();

        $table->string('oued', 120)->nullable();
        $table->decimal('niveau_actuel', 8, 2)->nullable();
        $table->unsignedTinyInteger('taux_remplissage')->nullable();
        $table->date('date_mesure')->nullable();
        $table->string('image_url', 500)->nullable();
        $table->decimal('latitude', 10, 6)->nullable();
        $table->decimal('longitude', 10, 6)->nullable();

        $table->timestamps();
    });
}

    public function down(): void
{
    Schema::table('barrages', function (Blueprint $table) {

        if (Schema::hasColumn('barrages', 'oued')) {
            $table->dropColumn('oued');
        }

        if (Schema::hasColumn('barrages', 'niveau_actuel')) {
            $table->dropColumn('niveau_actuel');
        }

        if (Schema::hasColumn('barrages', 'taux_remplissage')) {
            $table->dropColumn('taux_remplissage');
        }

        if (Schema::hasColumn('barrages', 'date_mesure')) {
            $table->dropColumn('date_mesure');
        }

        if (Schema::hasColumn('barrages', 'image_url')) {
            $table->dropColumn('image_url');
        }

        if (Schema::hasColumn('barrages', 'latitude')) {
            $table->dropColumn('latitude');
        }

        if (Schema::hasColumn('barrages', 'longitude')) {
            $table->dropColumn('longitude');
        }
    });
}
};

