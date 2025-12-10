<?php

namespace App\Exports\Kapmb\SetupPMB;

use App\Models\KaPmb\SetupPmb\SetupDaftarPresenter;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;

class DaftarPresenterExport implements FromCollection, WithHeadings
{
    /**
     * @return \Illuminate\Support\Collection
     */
    public function collection()
    {
        return SetupDaftarPresenter::select('kode', 'nama', 'status')->get();
    }

    public function headings(): array
    {
        return [
            'Kode',
            'Nama',
            'Status',
        ];
    }
}
