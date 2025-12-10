<?php

namespace App\Exports\Prodi;

use App\Models\MasterData\Referensi\M_Card;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;

class CetakKartuExport implements FromCollection, WithHeadings
{
    /**
     * @return \Illuminate\Support\Collection
     */
    public function collection()
    {
        return M_Card::with('mahasiswa.prodi', 'mahasiswa.user', 'mahasiswa.biodata')
            ->get()
            ->map(function ($card) {
                return [
                    'npm' => $card->nim,
                    'nama' => $card->mahasiswa?->biodata?->nama,
                    'prodi' => $card->mahasiswa?->prodi?->nama_prodi . ' - ' . $card->mahasiswa?->prodi?->kode_prodi,
                    'cetak_kartu' => $card->cetak_kartu ?? 0,
                ];
            });
    }

    public function headings(): array
    {
        return [
            'NPM',
            'Nama',
            'Program Studi',
            'Cetak Kartu',
        ];
    }
}
