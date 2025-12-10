<?php

namespace App\Http\Controllers\MasterData\Referensi;

use App\Http\Controllers\Controller;
use App\Models\MasterData\Referensi\Saat;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class SaatController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.referensi.saat.index', only: ['index']),
            new Middleware('permission:master-data.referensi.saat.create', only: ['create', 'store']),
            new Middleware('permission:master-data.referensi.saat.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.referensi.saat.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        // Get saat
        $saat = Saat::select('id', 'nama')
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        // Render view
        return inertia('master-data/referensi/saat/index', [
            'saat' => $saat,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'nama' => 'required',
        ]);

        Saat::create([
            'nama' => $request->nama,
            'created_by' => auth()->user()->id,
        ]);

        return back();
    }

    public function update(Request $request, $id)
    {
        $saat = Saat::find($id);

        $saat->update([
            'nama' => $request->nama,
            'updated_by' => auth()->user()->id,
        ]);

        return back();
    }
}
