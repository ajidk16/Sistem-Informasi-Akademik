<?php

namespace App\Exports\Kapmb\SetupPMB;

use App\Models\KaPmb\SetupPmb\SetupGelombangPmb;
use Illuminate\Support\Facades\DB;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;

class GelombangExport implements FromCollection, WithHeadings
{
    /**
     * @return \Illuminate\Support\Collection
     */
    public function collection()
    {
        return SetupGelombangPmb::select(
            'kode as Gelombang',
            'nama as Nama',
            DB::raw("CONCAT(DATE_FORMAT(tgl_pmb_from, '%d-%m-%Y'), ' s/d ', DATE_FORMAT(tgl_pmb_to, '%d-%m-%Y')) as Periode"),
            DB::raw("CONCAT(DATE_FORMAT(tgl_usm_from, '%d-%m-%Y'), ' s/d ', DATE_FORMAT(tgl_usm_to, '%d-%m-%Y')) as Ujian"),
            DB::raw("CONCAT(DATE_FORMAT(tgl_pembayaran_from, '%d-%m-%Y'), ' s/d ', DATE_FORMAT(tgl_pembayaran_to, '%d-%m-%Y')) as Bayar"),
            DB::raw("IF(status, 'Aktif', 'Non Aktif') as Status")
        )->get();
    }

    public function headings(): array
    {
        return [
            "Gelombang",
            "Nama",
            "Periode",
            "Ujian",
            "Bayar",
            "Status",
        ];
    }
}
