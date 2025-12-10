<?php

namespace App\Exports\Kapmb\SetupPMB;

use App\Models\KaPmb\SetupPmb\SetupPmbStatusAwal;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;

class StatusAwalExport implements FromCollection,  WithHeadings
{
    /**
     * @return \Illuminate\Support\Collection
     */
    public function collection()
    {
        return SetupPmbStatusAwal::select('kode', 'nama', 'catatan', 'status')->get();
    }

    public function headings(): array
    {
        return [
            'Kode',
            'Nama',
            'Catatan',
            'Status',
        ];
    }
}
