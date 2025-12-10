import { Header } from '@/components/header';
import {  SelectOption } from '@/components/shared/filter-select-input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head, usePage } from '@inertiajs/react';
import { Edit, Printer } from 'lucide-react';
import React, { Fragment, useState } from 'react';
import { AsyncComboboxField } from '@/components/shared/async-combobox-field';
import { ComboboxField } from '@/components/shared/combobox-field';
import { PageProps } from '@/types';
import { Prodi } from '@/types/master-data/prodi';
import { Program } from '@/types/master-data/program';
import { set } from 'lodash';

interface MahasiswaData {
    id: string;
    pmb: string;
    nama: string;
    asalSekolah: string;
    formulir: string;
    program: string;
    status: 'Lulus' | 'Tidak Lulus' | 'Diproses';
    pilihan: string;
    prestasi: number;
    nilaiUjian: number;
    nilaiSekolah: number;
    detail: {
        email: string;
        telepon: string;
        alamat: string;
        catatanVerifikator: string;
    };
}

const dummyMahasiswaData: MahasiswaData[] = [
    {
        id: 'mhs-001',
        pmb: '2024/G1',
        nama: 'Aulia Rahman',
        asalSekolah: 'SMA Negeri 3 Bandung',
        formulir: 'Reguler',
        program: 'S1',
        status: 'Diproses',
        pilihan: 'Teknik Informatika',
        prestasi: 88,
        nilaiUjian: 92,
        nilaiSekolah: 85,
        detail: {
            email: 'aulia.r@example.com',
            telepon: '081234567890',
            alamat: 'Jl. Cihampelas No. 12, Bandung',
            catatanVerifikator: 'Berkas lengkap, menunggu hasil ujian.',
        },
    },
    {
        id: 'mhs-002',
        pmb: '2024/G1',
        nama: 'Budi Hartono',
        asalSekolah: 'SMK Telkom Jakarta',
        formulir: 'Beasiswa',
        program: 'D3',
        status: 'Lulus',
        pilihan: 'Manajemen Informatika',
        prestasi: 95,
        nilaiUjian: 89,
        nilaiSekolah: 91,
        detail: {
            email: 'budi.h@example.com',
            telepon: '082345678901',
            alamat: 'Jl. Sudirman Kav. 5, Jakarta Selatan',
            catatanVerifikator: 'Memenuhi syarat beasiswa prestasi nasional.',
        },
    },
    {
        id: 'mhs-003',
        pmb: '2024/G2',
        nama: 'Citra Lestari',
        asalSekolah: 'SMA Negeri 1 Yogyakarta',
        formulir: 'Reguler',
        program: 'S1',
        status: 'Tidak Lulus',
        pilihan: 'Desain Komunikasi Visual',
        prestasi: 80,
        nilaiUjian: 74,
        nilaiSekolah: 82,
        detail: {
            email: 'citra.l@example.com',
            telepon: '083456789012',
            alamat: 'Jl. Malioboro No. 34, Yogyakarta',
            catatanVerifikator: 'Nilai ujian tidak memenuhi passing grade.',
        },
    },
];

interface IndexProps extends PageProps {
    setup_program: Program[];
    setup_prodi: Prodi[];
}

interface FiltersState {
    program_id: string;
    prodi_id: string;
    mahasiswa_id: string;
}

interface FilterConfig {
    id: keyof FiltersState;
    label: string;
    placeholder: string;
    options: SelectOption[];
}

const Index = () => {
    const { setup_program, setup_prodi } = usePage<IndexProps>().props;

    const [filters, setFilters] = useState({
        prodi_id: new URLSearchParams(window.location.search).get('prodi_id') || '',
        program_id: new URLSearchParams(window.location.search).get('program_id') || '',
        mahasiswa_id: new URLSearchParams(window.location.search).get('mahasiswa_id') || '',
    });

     const [selectedMahasiswa, setSelectedMahasiswa] = useState<string>(new URLSearchParams(window.location.search).get('mahasiswa_id') || '');

        const handleMahasiswaSelect = (mahasiswaId: string) => {
            setSelectedMahasiswa(mahasiswaId);
            setFilters((prev) => ({ ...prev, mahasiswa_id: mahasiswaId }));
        };


    const handleFilterChange = (filterName: keyof typeof filters, value: string) => {
        setFilters((prevFilters) => ({
            ...prevFilters,
            [filterName]: value,
        }));
    };

    const onShowClick = () => {
        console.log('Filters applied:', filters);
    };

    const filterConfigs: FilterConfig[] = [
        {
            id: 'program_id',
            label: 'Program',
            placeholder: 'Pilih program',
            options: setup_program.map((p) => ({
                value: p.id.toString(),
                label: `${p.nama} `,
            })),
        },
        {
            id: 'prodi_id',
            label: 'Prodi',
            placeholder: 'Pilih Prodi',
            options: setup_prodi.map((p) => ({
                value: p.id.toString(),
                label: `${p.nama_prodi} `,
            })),
        },
    ];

    return (
        <div className="bg-background">
            <Head title="Alumni" />
            <div className="w-full">
                <Header title="Alumni" subtitle="Gunakan filter untuk menampilkan data mahasiswa" />
            </div>

            <Card className="m-6">
                <CardContent>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {filterConfigs.slice(0, 2).map((filter) => (
                           <ComboboxField
                                    key={filter.id}
                                    label={filter.label}
                                    placeholder={filter.placeholder}
                                    options={filter.options}
                                    value={filters[filter.id]}
                                    onChange={(value) => handleFilterChange(filter.id, value)}
                                    searchPlaceholder={`Cari ${filter.label.toLowerCase()}...`}
                                    emptyMessage={`${filter.label.toLowerCase()} Tidak ditemukan`}
                                />
                        ))}
                    </div>
                    <div className="my-4">
                       <AsyncComboboxField
                            label="Mahasiswa"
                            placeholder="Cari mahasiswa berdasarkan NIM atau nama..."
                            endpoint="/api/v1/master-data/mahasiswa/search"
                            value={selectedMahasiswa}
                            onValueChange={handleMahasiswaSelect}
                            searchPlaceholder="Ketik NIM atau nama mahasiswa..."
                            emptyMessage="Mahasiswa tidak ditemukan"
                        />
                    </div>
                    <Button variant="outline" onClick={onShowClick}>
                        Tampilkan
                    </Button>
                </CardContent>
            </Card>

            <Card className="m-6">
                <CardContent className="-mt-4">
                    <TableFilter
                        withFilterPage={true}
                        currentPage={1}
                        perPage={10}
                        url={route('kapmb.setup-pmb.gelombang.index')}
                        placeholder="Cari mahasiswa..."
                    />
                    <TableCard className="mt-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-8">#</TableHead>
                                    <TableHead>NPM</TableHead>
                                    <TableHead>Nama</TableHead>
                                    <TableHead>Prodi</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>NoHp</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {dummyMahasiswaData.map((mahasiswa, idx) => (
                                    <Fragment key={mahasiswa.id}>
                                        <TableRow className="cursor-pointer hover:bg-muted/50">
                                            <TableCell className="text-center">{idx + 1}</TableCell>
                                            <TableCell>{mahasiswa.pmb}</TableCell>
                                            <TableCell className="font-medium">{mahasiswa.nama}</TableCell>
                                            <TableCell>{mahasiswa.asalSekolah}</TableCell>
                                            <TableCell>{mahasiswa.formulir}</TableCell>
                                            <TableCell>{mahasiswa.program}</TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-2">
                                                    <Printer size={16} />
                                                    <Edit size={16} />
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    </Fragment>
                                ))}
                            </TableBody>
                        </Table>
                    </TableCard>
                </CardContent>
            </Card>
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
