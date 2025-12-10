'use client';

import { Header } from '@/components/header';
import { FilterSelectInput, SelectOption } from '@/components/shared/filter-select-input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import React, { Fragment, useState } from 'react';
import WisudaTabs from '../tabs';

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

const fakultasList: SelectOption[] = [
    { value: 'fasilkom', label: 'Fakultas Ilmu Komputer' },
    { value: 'feb', label: 'Fakultas Ekonomi dan Bisnis' },
    { value: 'ft', label: 'Fakultas Teknik' },
];

const programStudiList: SelectOption[] = [
    { value: 'si', label: 'Sistem Informasi' },
    { value: 'ti', label: 'Teknik Informatika' },
    { value: 'dkv', label: 'Desain Komunikasi Visual' },
];

const statusMahasiswaList: SelectOption[] = [
    { value: 'aktif', label: 'Aktif' },
    { value: 'cuti', label: 'Cuti' },
    { value: 'lulus', label: 'Lulus' },
];

const kampusList: SelectOption[] = [
    { value: 'a', label: 'Kampus A - Salemba' },
    { value: 'b', label: 'Kampus B - Depok' },
];

interface FiltersState {
    fakultas: string;
    tahun_akademik: string;
    prodi: string;
    kampus: string;
}

interface FilterConfig {
    id: keyof FiltersState;
    label: string;
    placeholder: string;
    options: SelectOption[];
}

const Index = () => {
    const [filters, setFilters] = useState({
        fakultas: '',
        tahun_akademik: '',
        prodi: '',
        kampus: '',
        nim: '',
    });

    const [openRowId, setOpenRowId] = useState<string | null>(null);

    const handleToggleRow = (rowId: string) => {
        setOpenRowId(openRowId === rowId ? null : rowId);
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
            id: 'tahun_akademik',
            label: 'Tahun Akademik',
            placeholder: 'Pilih Tahun Akademik',
            options: statusMahasiswaList,
        },
        {
            id: 'fakultas',
            label: 'Fakultas / Institusi',
            placeholder: 'Pilih Fakultas / Institusi',
            options: fakultasList,
        },
        {
            id: 'prodi',
            label: 'Program Studi',
            placeholder: 'Pilih Program Studi',
            options: programStudiList,
        },
        {
            id: 'kampus',
            label: 'Kampus',
            placeholder: 'Pilih Kampus',
            options: kampusList,
        },
    ];

    const totalColumns = 11;

    return (
        <div className="bg-background">
            <Head title="Administrasi Wisuda" />
            <div className="w-full">
                <Header title="Administrasi Wisuda" subtitle="Gunakan filter untuk menampilkan data mahasiswa" />
            </div>

            <div className="p-6">
                <WisudaTabs />
            </div>

            <Card className="m-6">
                <CardContent>
                    <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                        {filterConfigs.map((filter) => (
                            <FilterSelectInput
                                key={filter.id}
                                label={filter.label}
                                placeholder={filter.placeholder}
                                options={filter.options}
                                value={filters[filter.id]}
                                onChange={(value) => handleFilterChange(filter.id, value)}
                            />
                        ))}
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
                                    <TableHead>No Wisuda</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>No Ijazah</TableHead>
                                    <TableHead>No Transkrip</TableHead>
                                    <TableHead>NIN</TableHead>
                                    <TableHead>NIK</TableHead>
                                    <TableHead>Prodi</TableHead>
                                    <TableHead>NPM</TableHead>
                                    <TableHead>Nama</TableHead>
                                    <TableHead>TTL</TableHead>
                                    <TableHead>Kelamin</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {dummyMahasiswaData.map((mahasiswa) => (
                                    <Fragment key={mahasiswa.id}>
                                        <TableRow onClick={() => handleToggleRow(mahasiswa.id)} className="cursor-pointer hover:bg-muted/50">
                                            <TableCell className="text-center">
                                                {openRowId === mahasiswa.id ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                                            </TableCell>
                                            <TableCell>{mahasiswa.pmb}</TableCell>
                                            <TableCell className="font-medium">{mahasiswa.nama}</TableCell>
                                            <TableCell>{mahasiswa.asalSekolah}</TableCell>
                                            <TableCell>{mahasiswa.formulir}</TableCell>
                                            <TableCell>{mahasiswa.program}</TableCell>
                                            <TableCell>{mahasiswa.status}</TableCell>
                                            <TableCell>{mahasiswa.pilihan}</TableCell>
                                            <TableCell>{mahasiswa.pilihan}</TableCell>
                                            <TableCell>{mahasiswa.pilihan}</TableCell>
                                            <TableCell>{mahasiswa.pilihan}</TableCell>
                                            <TableCell>{mahasiswa.pilihan}</TableCell>
                                        </TableRow>

                                        {openRowId === mahasiswa.id && (
                                            <TableRow className="bg-muted hover:bg-muted">
                                                <TableCell colSpan={totalColumns} className="p-4">
                                                    <Accordion type="single" collapsible defaultValue="item-1">
                                                        <AccordionItem value="item-1">
                                                            <AccordionTrigger className="font-semibold">Informasi Kontak & Alamat</AccordionTrigger>
                                                            <AccordionContent>
                                                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                                                    <div className="flex flex-col">
                                                                        <span className="text-xs font-medium text-muted-foreground">Email</span>
                                                                        <span>{mahasiswa.detail.email}</span>
                                                                    </div>
                                                                    <div className="flex flex-col">
                                                                        <span className="text-xs font-medium text-muted-foreground">Telepon</span>
                                                                        <span>{mahasiswa.detail.telepon}</span>
                                                                    </div>
                                                                    <div className="col-span-full flex flex-col">
                                                                        <span className="text-xs font-medium text-muted-foreground">Alamat</span>
                                                                        <span>{mahasiswa.detail.alamat}</span>
                                                                    </div>
                                                                </div>
                                                            </AccordionContent>
                                                        </AccordionItem>

                                                        <AccordionItem value="item-2">
                                                            <AccordionTrigger className="font-semibold">Catatan Verifikator</AccordionTrigger>
                                                            <AccordionContent>
                                                                <p className="text-sm">{mahasiswa.detail.catatanVerifikator}</p>
                                                            </AccordionContent>
                                                        </AccordionItem>

                                                        <AccordionItem value="item-3">
                                                            <AccordionTrigger className="font-semibold">Aksi Lanjutan</AccordionTrigger>
                                                            <AccordionContent>
                                                                <div className="flex gap-2">
                                                                    <Button size="sm" variant="outline">
                                                                        Verifikasi Berkas
                                                                    </Button>
                                                                    <Button size="sm" variant="destructive">
                                                                        Tolak Pendaftaran
                                                                    </Button>
                                                                </div>
                                                            </AccordionContent>
                                                        </AccordionItem>
                                                    </Accordion>
                                                </TableCell>
                                            </TableRow>
                                        )}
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
