<?php

namespace App\Services\Dto;

use Spatie\TypeScriptTransformer\Attributes\TypeScript;

#[TypeScript]
class OfferDto
{
    public OfferDataDto $data;
    public OfferResultDto $results;

    public function __construct(
        public int $id,
        public string $name,
        public ?\DateTime $created_at,
        public ?\DateTime $updated_at,
        array $data,
        array $results
    ) {
        $this->data = new OfferDataDto(
            numberA: $data['numberA'],
            numberB: $data['numberB']
        );
        $this->results = new OfferResultDto(
            sum: $results['sum']
        );
    }
}