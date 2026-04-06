<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Barrage extends Model
{
    use HasFactory;

    protected $table = 'barrages';

    protected $fillable = [
        'nom_barrage',
        'localisation',
        'oued',
        'date_creation',
        'capacite',
        'niveau_actuel',
        'taux_remplissage',
        'date_mesure',
        'image_url',
        'latitude',
        'longitude',
    ];

    protected $casts = [
        'date_creation'    => 'date:Y-m-d',
        'date_mesure'      => 'date:Y-m-d',
        'capacite'         => 'float',
        'niveau_actuel'    => 'float',
        'taux_remplissage' => 'integer',
        'latitude'         => 'float',
        'longitude'        => 'float',
    ];
}
