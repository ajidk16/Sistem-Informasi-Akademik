<?php

namespace App\Exports\Kapmb\SetupPMB;

use App\Models\KaPmb\SetupPmb\MSetupPmbPrasyarat;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;

class PrasyaratFormulirExport implements FromCollection, WithHeadings
{
    /**
     * @return \Illuminate\Support\Collection
     */
    public function collection()
    {
        return MSetupPmbPrasyarat::select('kode', 'nama', 'script', 'keterangan', 'status')->get();
    }

    public function headings(): array
    {
        return [
            'Kode',
            'Nama',
            'Script',
            'Keterangan',
            'Status',
        ];
    }
}
