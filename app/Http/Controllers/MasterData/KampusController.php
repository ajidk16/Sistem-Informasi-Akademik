<?php

namespace App\Http\Controllers\MasterData;

use App\Http\Controllers\Controller;
use App\Http\Requests\MasterData\KampusRequest;
use App\Models\MasterData\Kampus;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class KampusController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:master-data.kampus.index', only: ['index']),
            new Middleware('permission:master-data.kampus.create', only: ['create', 'store']),
            new Middleware('permission:master-data.kampus.update', only: ['edit', 'update']),
            new Middleware('permission:master-data.kampus.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);

        // Get jenjangs
        $kampus = Kampus::select('id', 'kode', 'nama', 'status')
            ->search()
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        // Render view
        return inertia('master-data/kampus/index', [
            'kampus' => $kampus,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function store(KampusRequest $request)
    {
        // Create Kampus
        Kampus::create([
            'kode' => $request->kode,
            'nama' => $request->nama,
            'alamat' => $request->alamat,
            'kota' => $request->kota,
            'phone' => $request->phone,
            'fax' => $request->fax,
            'email' => $request->email,
            'website' => $request->website,
            'status' => $request->status,
            'created_by' => auth()->id(),
        ]);

        return to_route('master-data.kampus.index');
    }

    public function update(KampusRequest $request, $id)
    {
        // Find Kampus by ID
        $kampus = Kampus::findOrFail($id);
        // Update Kampus
        $kampus->update([
            'kode' => $request->kode,
            'nama' => $request->nama,
            'alamat' => $request->alamat,
            'kota' => $request->kota,
            'phone' => $request->phone,
            'fax' => $request->fax,
            'email' => $request->email,
            'website' => $request->website,
            'status' => $request->status,
            'updated_by' => auth()->id(),
        ]);

        return to_route('master-data.kampus.index');
    }
}
