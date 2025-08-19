<?php

namespace App\Http\Middleware;

use Closure;

class DelayMiddleware
{
    public function handle($request, Closure $next)
    {
        sleep(2);
        return $next($request);
    }
}
