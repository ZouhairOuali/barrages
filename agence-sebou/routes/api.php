<?php

// routes/api.php
// Add these lines to your existing api.php

use App\Http\Controllers\Api\BarrageController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Barrages API — Public read routes
|--------------------------------------------------------------------------
*/
Route::get('/barrages',       [BarrageController::class, 'index']);
Route::get('/barrages/{id}',  [BarrageController::class, 'show']);

/*
|--------------------------------------------------------------------------
| Barrages API — Protected write routes (requires Sanctum auth)
|--------------------------------------------------------------------------
| Uncomment the middleware once you have Sanctum set up:
|   Route::middleware('auth:sanctum')->group(function () { ... });
|
| For now, all routes are open so you can test quickly.
*/
Route::post('/barrages',          [BarrageController::class, 'store']);
Route::put('/barrages/{id}',      [BarrageController::class, 'update']);
Route::delete('/barrages/{id}',   [BarrageController::class, 'destroy']);


/*
|--------------------------------------------------------------------------
| Auth routes (basic — extend with Sanctum later)
|--------------------------------------------------------------------------
*/
Route::post('/login', function (\Illuminate\Http\Request $request) {
    $request->validate(['email' => 'required|email', 'password' => 'required']);

    if (!\Illuminate\Support\Facades\Auth::attempt($request->only('email', 'password'))) {
        return response()->json(['message' => 'Identifiants incorrects.'], 401);
    }

    $user  = \Illuminate\Support\Facades\Auth::user();
    $token = $user->createToken('abhs-token')->plainTextToken;

    return response()->json([
        'token' => $token,
        'user'  => ['name' => $user->name, 'email' => $user->email],
    ]);
});

Route::post('/logout', function (\Illuminate\Http\Request $request) {
    $request->user()->currentAccessToken()->delete();
    return response()->json(['message' => 'Déconnecté']);
})->middleware('auth:sanctum');
