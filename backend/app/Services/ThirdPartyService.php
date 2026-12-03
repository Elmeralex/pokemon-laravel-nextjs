<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;

// Calling Pokemon list from the Pokemon API
class ThirdPartyService
{
    protected $baseUrl;
    
    public function __construct()
    {
        // Initialize the third-party service
        $this->baseUrl = config('services.pokeapi.base_url');
    }

    #Get Pokemon list from the Pokemon API
    public function getPosts(int $page, int $limit): array
    {
        try {
            $offset = ($page - 1) * $limit;

            $response = Http::get($this->baseUrl . '/pokemon', [
                'limit'  => $limit,
                'offset' => $offset,
            ]);

            $list = $response->json('results');

            $pokemonList = [];
            foreach ($list as $result) {
                $pokemonList[] = $this->getPostDetails($result['name']);
            }

            return $pokemonList;
        } catch (\Exception $e) {
            // Handle the exception, log it, or return a default response
            return ['error' => 'Failed to fetch data from the third-party service.'];
        }
    }

    #Get Pokemon list from the Pokemon API
    public function getMorePosts(int $page, int $limit): array
    {
        try {
            $offset = ($page - 1) * $limit;

            $response = Http::get($this->baseUrl . '/pokemon', [
                'limit'  => $limit,
                'offset' => $offset,
            ]);

            $list = $response->json('results');

            $pokemonList = [];
            foreach ($list as $result) {
                $pokemonList[] = $this->getPostDetails($result['name']);
            }

            return $pokemonList;
        } catch (\Exception $e) {
            // Handle the exception, log it, or return a default response
            return ['error' => 'Failed to fetch data from the third-party service.'];
        }
    }


    #Get Pokemon details from the Pokemon API
    private function getPostDetails(string $name): array
    {
        try {
            $response = Http::get($this->baseUrl . '/pokemon/' . $name);
            $response = $this -> getPostDetailsInformation($response->json());

            return $response;
        } catch (\Exception $e) {
            // Handle the exception, log it, or return a default response
            return ['error' => 'Failed to fetch data from the third-party service.'];
        }
    }

    #Format of Pokemon details
    private function getPostDetailsInformation(array $detail): array
    {
        return [
            'name'   => $detail['name'],
            'image'  => data_get($detail, 'sprites.other.official-artwork.front_default'),
            'height' => $detail['height'],
            'weight' => $detail['weight'],
            'types'  => collect($detail['types'])->pluck('type.name')->all(),
        ];
    }

}