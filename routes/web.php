<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('home');
})->name('home');

Route::get('/offers', [App\Http\Controllers\OfferController::class, 'index'])->name('offers.index');
Route::inertia('/offers/new', 'offer');
Route::get('/offers/{id}', [App\Http\Controllers\OfferController::class, 'show'])->name('offers.show');
Route::post('/offers', [App\Http\Controllers\OfferController::class, 'store'])->name('offers.store');
Route::put('/offers/{id}', [App\Http\Controllers\OfferController::class, 'update'])->name('offers.update');
Route::delete('/offers/{id}', [App\Http\Controllers\OfferController::class, 'destroy'])->name('offers.destroy');

// API routes for calculations
Route::post('/calculate', [App\Http\Controllers\OfferController::class, 'calculate'])->name('calculate');

// API routes for React SPA
Route::prefix('api')->group(function () {
    Route::get('/offers', [App\Http\Controllers\OfferController::class, 'apiIndex']);
    Route::get('/offers/{id}', [App\Http\Controllers\OfferController::class, 'apiShow']);
    Route::post('/offers', [App\Http\Controllers\OfferController::class, 'store']);
    Route::put('/offers/{id}', [App\Http\Controllers\OfferController::class, 'update']);
    Route::delete('/offers/{id}', [App\Http\Controllers\OfferController::class, 'destroy']);
    Route::post('/calculate', [App\Http\Controllers\OfferController::class, 'calculate']);
});
