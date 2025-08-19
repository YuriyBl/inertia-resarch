<?php

namespace App\Repositories;

use App\Models\Offer;

class OfferRepository
{
    private Offer $model;

    public function __construct()
    {
        $this->model = new Offer();
    }

    public function all()
    {
        return $this->model->all();
    }

    public function find($id)
    {
        return $this->model->find($id);
    }

    public function create(array $data)
    {
        return $this->model->create($data);
    }

    public function update($id, array $data)
    {
        $offer = $this->model->find($id);
        
        if (!$offer) {
            return false;
        }

        $offer->update($data);
        return $offer;
    }

    public function delete($id)
    {
        $offer = $this->model->find($id);
        
        if (!$offer) {
            return false;
        }

        return $offer->delete();
    }
}