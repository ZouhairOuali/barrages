<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Barrage;

class BarrageSeeder extends Seeder
{
    public function run()
    {
        Barrage::create([
            "id"=> 4,
            'name' => 'Barrage de Sidi Salem',
            'capacite' => 1000000,
            'location' => 'Sidi Salem, Tunisia',
            "date_creation"=> "1997-01-15",
            "created_at"=> "-000001-11-30T00:00:00.000000Z",
            "updated_at"=> null
        ]);

        Barrage::create([
            'name' => 'Barrage de Sidi El Barrak',
            'capacite' => 500000,
            'location' => 'Sidi El Barrak, Tunisia',
            "date_creation"=> "1997-01-15",
            "created_at"=> "-000001-11-30T00:00:00.000000Z",
            "updated_at"=> null
        ]);

        Barrage::create([
            'name' => 'Barrage de Sidi Saad',
            'capacite' => 750000,
            'location' => 'Sidi Saad, Tunisia',
            "date_creation"=> "1997-01-15",
            "created_at"=> "-000001-11-30T00:00:00.000000Z",
            "updated_at"=> null
        ]);
    }
}
