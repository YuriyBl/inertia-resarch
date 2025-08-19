<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Offer extends Model
{
    /** @use HasFactory<\Database\Factories\OfferFactory> */
    use HasFactory;

    protected $fillable = ['name', 'data', 'results'];

    /**
     * Get the data of the offer.
     */
    public function getDataAttribute($value)
    {
        return json_decode($value, true);
    }

    /**
     * Set the data of the offer.
     */
    public function setDataAttribute($value)
    {
        $this->attributes['data'] = json_encode($value);
    }

    /**
     * Get the results of the offer.
     */
    public function getResultsAttribute($value)
    {
        return json_decode($value, true);
    }

    /**
     * Set the results of the offer.
     */
    public function setResultsAttribute($value)
    {
        $this->attributes['results'] = json_encode($value);
    }
}
