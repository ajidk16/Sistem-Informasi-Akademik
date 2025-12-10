<?php

namespace App\Http\Controllers\Prodi\CetakKartu;

use App\Http\Controllers\Controller;
use App\Models\MasterData\Referensi\M_Card;
use Illuminate\Http\Request;

class CetakUasController extends Controller
{
    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);


        $card = M_Card::with('mahasiswa.prodi', 'mahasiswa.user')
            ->whereHas('mahasiswa', function ($query) use ($request) {
                $query->where('tahun_id', $request->tahun_id)
                    ->where('prodi_id', $request->prodi_id)
                    ->where('program_id', $request->program_id);
            })
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        return inertia('prodi/cetak-kartu/uas/index', [
            'cards' => $card,
            'currentPage' => $currentPage,
            'perPage' => $perPage
        ]);
    }
}
