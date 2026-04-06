<?php

namespace App\Http\Controllers;

use App\Models\NiveauEau;
use Illuminate\Http\Request;

class NiveauEauController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(NiveauEau::all());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $niveauEau = NiveauEau::create($request->all());

    return response()->json($niveauEau);
    }

    /**
     * Display the specified resource.
     */
    public function show(NiveauEau $niveauEau)
    {
        return response()->json($niveauEau);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, NiveauEau $niveauEau)
    {
        $niveauEau->update($request->all());
        return response()->json($niveauEau);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(NiveauEau $niveauEau)
    {
        $niveauEau->delete();
        return response()->json(['message' => 'deleted']);
    }
}
