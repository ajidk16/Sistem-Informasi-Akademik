<?php

namespace App\Http\Controllers\MasterData\Biaya;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\Biaya\KomposisiRequest;
use App\Models\MasterData\Biaya\Komposisi;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class KomposisiController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.biaya.komposisi.index', only: ['index']),
            new Middleware('permission:master-data.biaya.komposisi.create', only: ['store']),
            new Middleware('permission:master-data.biaya.komposisi.update', only: ['update']),
            new Middleware('permission:master-data.biaya.komposisi.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $komposisi = Komposisi::select('id', 'nama', 'keterangan', 'status')
            ->search()
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('master-data/biaya-potongan/index', [
            'komposisi' => $komposisi,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function store(KomposisiRequest $request)
    {
        $data = $request->validated();
        $data['created_by'] = auth()->user()->id;

        $komposisi = Komposisi::create($data);

        return to_route('master-data.biaya-potongan.komposisi.index');
    }

    public function update(KomposisiRequest $request, Komposisi $komposisi)
    {
        $data = $request->validated();
        $data['updated_by'] = auth()->user()->id;

        $komposisi->update($data);

        return to_route('master-data.biaya-potongan.komposisi.index');
    }

    public function destroy(Komposisi $komposisi)
    {
        $komposisi->delete();

        return to_route('master-data.biaya-potongan.komposisi.index');
    }
}
