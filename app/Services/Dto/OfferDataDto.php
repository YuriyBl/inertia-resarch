<?php

namespace App\Services\Dto;

use Spatie\TypeScriptTransformer\Attributes\TypeScript;

#[TypeScript]
class OfferDataDto
{
    public function __construct(
        public int $numberA,
        public int $numberB,
    ) {
    }
}