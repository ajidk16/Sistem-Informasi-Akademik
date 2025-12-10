<?php

namespace App\Http\Controllers\Baa\Wisuda;

use App\Http\Controllers\Controller;
use App\Http\Requests\Baa\Wisuda\StoreMWisudaRequest;
use App\Http\Requests\Baa\Wisuda\UpdateMWisudaRequest;
use App\Models\Baa\Wisuda;
use App\Models\MasterData\Fakultas;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;

class SetupWisudaController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:baa.wisuda.setup-wisuda.index', only: ['index']),
            new Middleware('permission:baa.wisuda.setup-wisuda.create', only: ['create', 'store']),
            new Middleware('permission:baa.wisuda.setup-wisuda.update', only: ['edit', 'update']),
            new Middleware('permission:baa.wisuda.setup-wisuda.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $search = $request->search;
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);
        $wisuda = Wisuda::query()
            ->where(function ($q) use ($search) {
                $q->where('nama', 'like', "%{$search}%")
                    ->orWhere('keterangan', 'like', "%{$search}%")
                    ->orWhere('sk_wisudawan', 'like', "%{$search}%");
            })
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('baa/wisuda/setup-wisuda/index', [
            'wisuda' => $wisuda,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    public function create()
    {
        return inertia('baa/wisuda/setup-wisuda/create', [
            'title' => 'Tambah Setup Wisuda',
            'description' => 'Tambah pengaturan Setup Wisuda.',
        ]);
    }

    public function store(StoreMWisudaRequest $request): RedirectResponse
    {
        $data = $request->validated();

        if ($request->hasFile('file')) {
            $path = $request->file('file')->store('wisuda-files');
            $data['file'] = $path;
        }
        $fakultas = Fakultas::first();
        $data['created_by'] = Auth::id();
        $data['fakultas_id'] = $fakultas->id;
        Wisuda::create($data);

        // $model = Wisuda::create(array_merge($data, ['created_by' => $request->user()->id]));
        return to_route('baa.wisuda.setup-wisuda.index');
    }

    public function edit($id)
    {
        $wisuda = Wisuda::findOrFail($id);

        return inertia('baa/wisuda/setup-wisuda/edit', [
            'title' => 'Edit Setup Wisuda',
            'description' => 'Edit pengaturan Setup Wisuda.',
            'wisuda' => $wisuda,
        ]);
    }

    public function update(UpdateMWisudaRequest $request, $id): RedirectResponse
    {
        $wisuda = Wisuda::findOrFail($id);
        $data = $request->validated();
        if ($request->hasFile('file')) {
            // remove old file
            if ($wisuda->file) {
                Storage::delete($wisuda->file);
            }
            $path = $request->file('file')->store('wisuda-files');
            $data['file'] = $path;
        }

        $wisuda->update(array_merge($data, ['updated_by' => $request->user()->id]));

        return to_route('baa.wisuda.setup-wisuda.index');
    }
}
