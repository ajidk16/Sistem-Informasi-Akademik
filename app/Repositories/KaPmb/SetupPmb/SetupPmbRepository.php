<?php

namespace App\Repositories\KaPmb\SetupPmb;

use App\Models\KaPmb\SetupPmb\SetupPmbStatusAwal;

class SetupPmbRepository
{
    public function getStatusAwal()
    {
        $currentPage = request()->input('page', 1);
        $perPage = request()->input('per_page', 10);

        return SetupPmbStatusAwal::select('id', 'kode', 'nama', 'status', 'catatan')
            ->search()
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();
    }
}
