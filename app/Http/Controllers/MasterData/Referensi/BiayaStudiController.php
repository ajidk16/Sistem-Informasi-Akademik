<?php

namespace App\Http\Controllers\MasterData\Referensi;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\Referensi\BiayaStudiRequest;
use App\Models\MasterData\Referensi\BiayaStudi;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Auth;

class BiayaStudiController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.referensi.biaya-studi.index', only: ['index']),
            new Middleware('permission:master-data.referensi.biaya-studi.create', only: ['create', 'store']),
            new Middleware('permission:master-data.referensi.biaya-studi.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.referensi.biaya-studi.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        $biayaStudi = BiayaStudi::select('id', 'kode', 'nama', 'beasiswa', 'status')
            ->search()
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('master-data/referensi/biaya-studi/index', [
            'biayaStudi' => $biayaStudi,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function store(BiayaStudiRequest $request)
    {
        $data = $request->validated();
        $data['created_by'] = Auth::id();
        BiayaStudi::create($data);

        return back();
    }

    public function update(BiayaStudiRequest $request, $id)
    {
        $biayaStudi = BiayaStudi::findOrFail($id);
        $data = $request->validated();
        $data['updated_by'] = Auth::id();
        $biayaStudi->update($data);

        return back();
    }
}
