<?php

namespace App\Http\Controllers\Baa;

use App\Http\Controllers\Controller;
use App\Models\MasterData\Mahasiswa\Mahasiswa;
use App\Models\MasterData\Referensi\M_Card;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Auth;

class KartuTandaMahasiswaController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:baa.kartu-tanda-mahasiswa.index', only: ['index']),
            new Middleware('permission:baa.kartu-tanda-mahasiswa.create', only: ['create', 'store']),
            new Middleware('permission:baa.kartu-tanda-mahasiswa.update', only: ['edit', 'update']),
            new Middleware('permission:baa.kartu-tanda-mahasiswa.delete', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);
        // dd($request->mahasiswa_id);

        // fakultas_id=1&kampus_id=1&mahasiswa_id=7&prodi_id=1&status_mahasiswa_id=1

        $mahasiswa = Mahasiswa::with(['biodata', 'prodi', 'kampus', 'card'])->where([
            'fakultas_id' => $request->fakultas_id,
            'prodi_id' => $request->prodi_id,
            'kampus_id' => $request->kampus_id,
        ])
            ->when($request->filled('mahasiswa_id'), fn($q) => $q->where('id', $request->mahasiswa_id))
            ->when($request->filled('search'), fn($q) => $q->search($request->search))
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();


        return inertia('baa/kartu-tanda-mahasiswa/index', [
            'title' => 'Kartu Tanda Mahasiswa',
            'description' => 'Kelola data kartu tanda mahasiswa',
            'mahasiswa' => $mahasiswa,
        ]);
    }

    public function updateOrCreateCard(Request $request)
    {

        $request->validate([
            'nim' => 'required|string|exists:m_mahasiswa,nim',
            'fakultas_id' => 'required|integer|exists:m_fakultas,id',
            'terima' => 'required|boolean',
            // 'cetak_kartu' => 'required|boolean',
            // 'tanggal_cetak' => 'nullable|date',
            // 'tanggal_terima' => 'nullable|date',
        ]);

        M_Card::updateOrCreate(
            [
                'nim' => $request->nim,
                'fakultas_id' => $request->fakultas_id,
            ],
            [
                'terima' => $request->terima,
                // 'cetak_kartu' => $request->cetak_kartu,
                // 'tanggal_cetak' => $request->tanggal_cetak,
                // 'tanggal_terima' => $request->tanggal_terima,
                'created_by' => Auth::user()->id,
            ]
        );

        return back();
    }
}
