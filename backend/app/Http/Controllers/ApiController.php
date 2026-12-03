<?php

namespace App\Http\Controllers;
use Illuminate\Http\Request;
use App\Services\ThirdPartyService;

class ApiController extends Controller
{
    protected $thirdPartyService;

    public function __construct(ThirdPartyService $thirdPartyService)
    {
        $this->thirdPartyService = $thirdPartyService;
    }

    public function getPosts(){

        $posts = $this->thirdPartyService->getPosts(1, 15); 
        return response()->json($posts);
    }

    public function getMorePosts(Request $request){

        $page = $request->query('page', 1);
        $limit = $request->query('limit', 15);

        $posts = $this->thirdPartyService->getMorePosts($page, $limit); 
        return response()->json($posts);
    }
}