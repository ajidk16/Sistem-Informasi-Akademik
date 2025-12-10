<?php

namespace App\Exports\Kapmb\SetupPMB;

use App\Models\KaPmb\SetupPmb\SetupPmbGrade;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;

class PmbGradeExport implements FromCollection, WithHeadings
{
    /**
     * @return \Illuminate\Support\Collection
     */
    public function collection()
    {
        return SetupPmbGrade::select('kode', 'nama', 'catatan', 'status')->get();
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
