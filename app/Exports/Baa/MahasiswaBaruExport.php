<?php

namespace App\Exports\Baa;

use App\Models\Pmb\FormulirPmb as PmbFormulirPmb;
use Illuminate\Contracts\View\View;
use Maatwebsite\Excel\Concerns\FromView;

class MahasiswaBaruExport implements FromView
{
    /**
     * $request expected to be an array of filters, e.g. request()->all()
     */
    public function __construct($request)
    {
        $this->request = $request;
    }

    public function view(): View
    {
        $r = $this->request;

        $query = PmbFormulirPmb::with(['biodata', 'prodi', 'program', 'status_awal', 'kampus', 'mahasiswa']);

        if (! empty($r['kampus_id'])) {
            $query->where('kampus_id', $r['kampus_id']);
        }
        if (! empty($r['prodi_id'])) {
            $query->where('prodi_id', $r['prodi_id']);
        }
        if (! empty($r['program_id'])) {
            $query->where('program_id', $r['program_id']);
        }
        if (! empty($r['formulir_id'])) {
            $query->where('setup_pmb_formulir_id', $r['formulir_id']);
        }
        if (! empty($r['search'])) {
            $query->where('nama', 'like', '%'.$r['search'].'%');
        }

        $items = $query->get();

        return view('pages.exports.baa.mahasiswa-baru.excel', [
            'items' => $items,
        ]);
    }
}
