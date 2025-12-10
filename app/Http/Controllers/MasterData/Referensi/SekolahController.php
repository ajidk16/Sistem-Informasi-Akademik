<?php

namespace App\Http\Controllers\MasterData\Referensi;

use App\Http\Controllers\Controller;
use App\Models\MasterData\Referensi\Sekolah;

class SekolahController extends Controller
{
    public function index()
    {
        $currentPage = request()->input('page', 1);
        $perPage = request()->input('per_page', 10);

        $sekolah = Sekolah::search()->paginate($perPage, ['*'], 'page', $currentPage);

        return inertia('master-data/referensi/sekolah/index', [
            'sekolah' => $sekolah,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }
}
