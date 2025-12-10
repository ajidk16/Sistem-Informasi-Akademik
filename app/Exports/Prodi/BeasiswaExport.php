<?php

namespace App\Exports\Prodi;

use App\Models\MasterData\Mahasiswa\Mahasiswa;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;

class BeasiswaExport implements FromCollection, WithHeadings
{
    /**
     * @return \Illuminate\Support\Collection
     */
    public function collection()
    {
        return Mahasiswa::with('biodata')
            ->get()
            ->map(function ($mahasiswa) {
                return [
                    'pembiayaan' => $mahasiswa->biayaStudi?->nama,
                    'nim' => $mahasiswa->nim,
                    'nik' => $mahasiswa->biodata?->nik,
                    'nama' => $mahasiswa->biodata?->nama,
                    'ttl' => $mahasiswa->biodata?->tempat_lahir . ', ' . $mahasiswa->biodata?->tanggal_lahir,
                    'nisn' => $mahasiswa->nisn,
                    'npsn' => $mahasiswa->nps,
                    'prodi' => $mahasiswa->prodi?->nama_prodi,
                ];
            });
    }

    public function headings(): array
    {
        return [
            'Pembiayaan',
            'NIM',
            'NIK',
            'Nama',
            'TTL',
            'NISN',
            'NPSN',
            'Program Studi',
        ];
    }
}
