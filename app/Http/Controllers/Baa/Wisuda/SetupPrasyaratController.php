<?php

namespace App\Http\Controllers\Baa\Wisuda;

use App\Http\Controllers\Controller;
use App\Models\Baa\Wisuda\SetupPrasyarat;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Http\Request;

class SetupPrasyaratController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:baa.wisuda.setup-prasyarat.index', only: ['index']),
            new Middleware('permission:baa.wisuda.setup-prasyarat.create', only: ['create', 'store']),
            new Middleware('permission:baa.wisuda.setup-prasyarat.update', only: ['edit', 'update']),
            new Middleware('permission:baa.wisuda.setup-prasyarat.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $prasyarat = SetupPrasyarat::paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('baa/wisuda/setup-prasyarat/index', [
            'prasyarat' => $prasyarat,
        ]);
    }
}
