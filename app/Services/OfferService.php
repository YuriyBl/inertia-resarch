<?php

namespace App\Services;

use App\Repositories\OfferRepository;
use App\Services\Dto\OfferDto;
use Illuminate\Http\Request;

class OfferService
{
    public function __construct(
        Request $request,
        private readonly OfferRepository $repository
    ) {
    }

    public function getAllOffers()
    {
        $offers = $this->repository->all();

        return $offers->map(function ($offer) {
            // Ensure data and results are arrays
            $data = is_array($offer->data) ? $offer->data : json_decode($offer->data, true);
            $results = is_array($offer->results) ? $offer->results : json_decode($offer->results, true);
            
            return new OfferDto(
                id: $offer->id,
                name: $offer->name,
                created_at: $offer->created_at,
                updated_at: $offer->updated_at,
                data: $data,
                results: $results
            );
        });
    }

    public function find($id)
    {
        $offer = $this->repository->find($id);

        if (!$offer) {
            return null;
        }
        
        // Ensure data and results are arrays
        $data = is_array($offer->data) ? $offer->data : json_decode($offer->data, true);
        $results = is_array($offer->results) ? $offer->results : json_decode($offer->results, true);
        
        return new OfferDto(
            id: $offer->id,
            name: $offer->name,
            created_at: $offer->created_at,
            updated_at: $offer->updated_at,
            data: $data,
            results: $results
        );
    }

    public function create(array $data)
    {
        return $this->repository->create($data);
    }

    public function update($id, array $data)
    {
        return $this->repository->update($id, $data);
    }

    public function delete($id)
    {
        return $this->repository->delete($id);
    }
}