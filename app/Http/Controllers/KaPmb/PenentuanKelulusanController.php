<?php

namespace App\Http\Controllers\KaPmb;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class PenentuanKelulusanController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:kapmb.penentuan-kelulusan.index', only: ['index']),
            new Middleware('permission:kapmb.penentuan-kelulusan.create', only: ['create', 'store']),
            new Middleware('permission:kapmb.penentuan-kelulusan.update', only: ['edit', 'update']),
            new Middleware('permission:kapmb.penentuan-kelulusan.delete', only: ['destroy']),
        ];
    }

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return inertia('kapmb/penentuan-kelulusan/index', [
            'title' => 'Penentuan Kelulusan',
            'description' => 'Kelola penentuan kelulusan mahasiswa baru',
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
