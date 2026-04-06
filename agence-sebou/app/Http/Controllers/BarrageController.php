<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Barrage;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class BarrageController extends Controller
{
    /**
     * GET /api/barrages
     * Liste tous les barrages (optionnel: ?search=...&filter=ok|warn|low)
     */
    public function index(Request $request): JsonResponse
    {
        $query = Barrage::query();

        if ($search = $request->query('search')) {
            $query->where(function ($q) use ($search) {
                $q->where('nom_barrage', 'like', "%$search%")
                  ->orWhere('localisation', 'like', "%$search%")
                  ->orWhere('oued', 'like', "%$search%");
            });
        }

        if ($filter = $request->query('filter')) {
            match ($filter) {
                'ok'   => $query->where('taux_remplissage', '>=', 70),
                'warn' => $query->whereBetween('taux_remplissage', [30, 69]),
                'low'  => $query->where('taux_remplissage', '<', 30),
                default => null,
            };
        }

        $barrages = $query->orderBy('nom_barrage')->get()->map(fn($b) => $this->format($b));

        return response()->json($barrages);
    }

    /**
     * POST /api/barrages
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'nom_barrage'       => 'required|string|max:120',
            'localisation'      => 'required|string|max:120',
            'oued'              => 'nullable|string|max:120',
            'date_creation'     => 'nullable|date',
            'capacite'          => 'nullable|numeric|min:0',
            'niveau_actuel'     => 'nullable|numeric|min:0',
            'taux_remplissage'  => 'nullable|integer|min:0|max:100',
            'date_mesure'       => 'nullable|date',
            'image_url'         => 'nullable|url|max:500',
            'latitude'          => 'nullable|numeric',
            'longitude'         => 'nullable|numeric',
        ]);

        $barrage = Barrage::create($validated);

        return response()->json($this->format($barrage), 201);
    }

    /**
     * GET /api/barrages/{id}
     */
    public function show(int $id): JsonResponse
    {
        $barrage = Barrage::findOrFail($id);
        return response()->json($this->format($barrage));
    }

    /**
     * PUT /api/barrages/{id}
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $barrage = Barrage::findOrFail($id);

        $validated = $request->validate([
            'nom_barrage'       => 'sometimes|required|string|max:120',
            'localisation'      => 'sometimes|required|string|max:120',
            'oued'              => 'nullable|string|max:120',
            'date_creation'     => 'nullable|date',
            'capacite'          => 'nullable|numeric|min:0',
            'niveau_actuel'     => 'nullable|numeric|min:0',
            'taux_remplissage'  => 'nullable|integer|min:0|max:100',
            'date_mesure'       => 'nullable|date',
            'image_url'         => 'nullable|url|max:500',
            'latitude'          => 'nullable|numeric',
            'longitude'         => 'nullable|numeric',
        ]);

        $barrage->update($validated);

        return response()->json($this->format($barrage));
    }

    /**
     * DELETE /api/barrages/{id}
     */
    public function destroy(int $id): JsonResponse
    {
        $barrage = Barrage::findOrFail($id);
        $barrage->delete();
        return response()->json(['message' => 'Barrage supprimé avec succès'], 200);
    }

    /**
     * Map DB columns → frontend shape expected by React
     */
    private function format(Barrage $b): array
    {
        $FALLBACK = "https://sygeo.ma/wp-content/uploads/2024/04/BARRAGE-sygeo_0003_BARRAGE-AL-WAHDA.jpg";

        return [
            'id'    => $b->id,
            'nom'   => $b->nom_barrage,
            'prov'  => $b->localisation,
            'oued'  => $b->oued ?? '',
            'cree'  => $b->date_creation,
            'cap'   => (float) ($b->capacite ?? 0),
            'niv'   => (float) ($b->niveau_actuel ?? 0),
            'pct'   => (int)   ($b->taux_remplissage ?? 0),
            'mes'   => $b->date_mesure,
            'img'   => $b->image_url ?: $FALLBACK,
            'lat'   => (float) ($b->latitude  ?? 34.0),
            'lng'   => (float) ($b->longitude ?? -5.0),
            // hist is empty if you don't have a history table yet
            'hist'  => [],
        ];
    }
}
