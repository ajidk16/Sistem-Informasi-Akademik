<?php

namespace App\Http\Controllers\MasterData\Referensi;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\Referensi\AgamaRequest;
use App\Models\MasterData\Referensi\Agama;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class AgamaController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.referensi.agama.index', only: ['index']),
            new Middleware('permission:master-data.referensi.agama.create', only: ['create', 'store']),
            new Middleware('permission:master-data.referensi.agama.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.referensi.agama.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $agama = Agama::select('id', 'kode', 'nama', 'status')
            ->search()
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('master-data/referensi/agama/index', [
            'agama' => $agama,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function store(AgamaRequest $request)
    {
        $data = $request->validated();
        $data['created_by'] = auth()->id();
        Agama::create($data);

        return back();
    }

    public function update(AgamaRequest $request, Agama $agama)
    {
        $data = $request->validated();
        $data['updated_by'] = auth()->id();
        $agama->update($data);

        return back();
    }

    public function destroy(Agama $agama)
    {
        $agama->delete();

        return back();
    }
}
