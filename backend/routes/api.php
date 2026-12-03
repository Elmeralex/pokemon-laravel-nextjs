<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ApiController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::get('/pokemons', [ApiController::class, 'getPosts']);

Route::get('/morePokemons', [ApiController::class, 'getMorePosts']);