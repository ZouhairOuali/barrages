<?php

use Illuminate\Support\Facades\Route;
// use App\Http\Controllers\ClientController;
// use App\Http\Controllers\AgenceController;
use App\Http\Controllers\BarrageController;

Route::get('/', function () {
    return "Home page";
});

// Route::resource('clients', ClientController::class);

// Route::get('/clients/test/{id}', function ($id) {
//     return "Test " . $id;
// });
// Route::resource('clients', ClientController::class);
// Route::resource('agences', AgenceController::class);
Route::resource('Barrages', BarrageController::class);
?>