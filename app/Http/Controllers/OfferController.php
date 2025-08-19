<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Services\OfferService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class OfferController extends Controller
{
    public function __construct(private readonly OfferService $service)
    {
    }

    public function index()
    {
        $offers = $this->service->getAllOffers();

        $test = $this->service->find(1);

        return Inertia::render('offers', [
            'offers' => $offers,
        ]);

        // return Inertia::render('home');
    }

    public function show($id)
    {
        $offer = $this->service->find($id);

        if (!$offer) {
            return redirect()->route('404');
        }

        return Inertia::render('offer', [
            'offer' => $offer,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'data' => 'required|array',
            'data.numberA' => 'required|numeric',
            'data.numberB' => 'required|numeric',
            'results' => 'required|array',
            'results.sum' => 'required|numeric',
        ]);

        $created = $this->service->create($request->all());

        if (!$created) {
            return response()->json(['error' => 'Failed to create offer'], 500);
        }

        return response()->json(['message' => 'Offer created successfully', 'offer' => $created]);
    }

    public function calculate(Request $request): JsonResponse
    {
        $request->validate([
            'numberA' => 'required|numeric',
            'numberB' => 'required|numeric',
        ]);

        $numberA = (int) $request->input('numberA');
        $numberB = (int) $request->input('numberB');
        $sum = $numberA + $numberB;

        return response()->json([
            'sum' => $sum,
            'numberA' => $numberA,
            'numberB' => $numberB,
        ]);
    }

    public function update(Request $request, $id): JsonResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'data' => 'required|array',
            'data.numberA' => 'required|numeric',
            'data.numberB' => 'required|numeric',
            'results' => 'required|array',
            'results.sum' => 'required|numeric',
        ]);

        $updated = $this->service->update($id, $request->all());

        if (!$updated) {
            return response()->json(['error' => 'Offer not found'], 404);
        }

        return response()->json(['message' => 'Offer updated successfully']);
    }

    public function destroy($id): JsonResponse
    {
        $deleted = $this->service->delete($id);

        if (!$deleted) {
            return response()->json(['error' => 'Offer not found'], 404);
        }

        return response()->json(['message' => 'Offer deleted successfully']);
    }

    // API methods for React SPA
    public function apiIndex(): JsonResponse
    {
        $offers = $this->service->getAllOffers();
        return response()->json($offers);
    }

    public function apiShow($id): JsonResponse
    {
        $offer = $this->service->find($id);

        if (!$offer) {
            return response()->json(['error' => 'Offer not found'], 404);
        }

        return response()->json($offer);
    }
}
