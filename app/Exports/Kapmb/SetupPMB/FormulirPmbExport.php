<?php

namespace App\Exports\Kapmb\SetupPMB;

use App\Models\KaPmb\SetupPmb\FormulirPmb;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;

class FormulirPmbExport implements FromCollection, WithHeadings
{
    /**
     * @return \Illuminate\Support\Collection
     */
    public function collection()
    {
        return FormulirPmb::select('nama', 'jumlah_pilihan', 'harga', 'status')->get();
    }

    public function headings(): array
    {
        return [
            'Nama',
            'Jumlah Pilihan',
            'Harga',
            'Status',
        ];
    }
}
