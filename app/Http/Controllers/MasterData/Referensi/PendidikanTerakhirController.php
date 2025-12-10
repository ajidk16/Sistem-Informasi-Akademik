<?php

namespace App\Http\Controllers\MasterData\Referensi;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\Referensi\PendidikanTerakhirRequest;
use App\Models\MasterData\Referensi\PendidikanTerakhir;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Auth;

class PendidikanTerakhirController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.referensi.pendidikan-terakhir.index', only: ['index']),
            new Middleware('permission:master-data.referensi.pendidikan-terakhir.create', only: ['create', 'store']),
            new Middleware('permission:master-data.referensi.pendidikan-terakhir.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.referensi.pendidikan-terakhir.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);
        $query = PendidikanTerakhir::query();
        $pendidikanTerakhir = $query
            ->search()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('master-data/referensi/pendidikan-terakhir/index', [
            'pendidikanTerakhir' => $pendidikanTerakhir,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function store(PendidikanTerakhirRequest $request)
    {
        $data = $request->validated();
        $data['created_by'] = Auth::id();
        PendidikanTerakhir::create($data);

        return back();
    }

    public function update(PendidikanTerakhirRequest $request, $id)
    {
        $pendidikanTerakhir = PendidikanTerakhir::findOrFail($id);
        $data = $request->validated();
        $data['updated_by'] = Auth::id();
        $pendidikanTerakhir->update($data);

        return back();
    }
}
