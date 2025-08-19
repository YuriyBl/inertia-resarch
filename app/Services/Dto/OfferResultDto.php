<?php

namespace App\Services\Dto;

use Spatie\TypeScriptTransformer\Attributes\TypeScript;

#[TypeScript]
class OfferResultDto
{
    public function __construct(
        public int $sum,
    ) {
    }
}