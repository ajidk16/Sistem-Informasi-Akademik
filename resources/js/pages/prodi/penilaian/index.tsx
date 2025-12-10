'use client';

import { Header } from '@/components/header';
import { ComboboxField } from '@/components/shared/combobox-field';
import DynamicDropdown, { MenuNode } from '@/components/shared/dynamic-dropdown';
import { SelectOption } from '@/components/shared/filter-select-input';
import { InfoItem } from '@/components/shared/info-item';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { Fakultas } from '@/types/master-data/fakultas';
import { Kampus } from '@/types/master-data/kampus';
import { Prodi } from '@/types/master-data/prodi';
import { JadwalKuliah } from '@/types/prodi/jadwal-kuliah';
import { Head, router, usePage } from '@inertiajs/react';
import { Printer } from 'lucide-react';
import React, { Fragment, useState } from 'react';

interface FiltersState {
    tahun_akademik_id: string;
    prodi_id: string;
    fakultas_id: string;
    kampus_id: string;
}

interface FilterConfig {
    id: keyof FiltersState;
    label: string;
    placeholder: string;
    options: SelectOption[];
}

type TypeData = {
    tahun_id: TahunAkademik[];
    fakultas_id: Fakultas[];
    kampus_id: Kampus[];
    prodi_id: Prodi[];
    jadwal_kuliah: {
        data: JadwalKuliah[];
    };
};

const listPenilaian = (item: JadwalKuliah): MenuNode[] => [
    {
        type: 'group',
        items: [
            {
                type: 'item',
                label: 'Nilai',
                onSelect: () => router.get(route('prodi.penilaian.edit', { id: item.uuid })),
            },
            {
                type: 'item',
                label: 'Kehadiran',
                onSelect: () => alert('Cetak KehadiranUAS clicked'),
            },
            {
                type: 'item',
                label: 'Export XL',
                shortcut: <Printer size={16} />,
                onSelect: () => alert('Cetak Export XL clicked'),
            },
        ],
    },
];

const Index = () => {
    const { jadwal_kuliah, tahun_id, kampus_id, prodi_id, fakultas_id } = usePage<TypeData>().props;

    const [filters, setFilters] = useState({
        tahun_akademik_id: new URLSearchParams(window.location.search).get('tahun_akademik_id') || localStorage.getItem('tahun_akademik_id')  || '',
        prodi_id: new URLSearchParams(window.location.search).get('prodi_id') || localStorage.getItem('prodi_id')  || '',
        fakultas_id: new URLSearchParams(window.location.search).get('fakultas_id') || localStorage.getItem('fakultas_id')  || '',
        kampus_id: new URLSearchParams(window.location.search).get('kampus_id') || localStorage.getItem('kampus_id')  || '',
        // angkatan: new URLSearchParams(window.location.search).get('angkatan') ?? '',
    });

    const handleFilterChange = (filterName: keyof typeof filters, value: string) => {
        setFilters((prevFilters) => ({
            ...prevFilters,
            [filterName]: value,
        }));
    };

    const onShowClick = () => {
        // console.log('Filters applied:', filters);
        router.get(
            window.location.pathname,
            {
                ...filters,
            },
            {
                preserveState: true,
                replace: true,
            },
        );
    };

    const filterConfigs: FilterConfig[] = [
        {
            id: 'tahun_akademik_id',
            label: 'Tahun Akademik',
            placeholder: 'Pilih Tahun Akademik',
            options: tahun_id.map((tahun) => ({
                value: tahun.id.toString(),
                label: tahun.nama_tahun_akademik,
            })),
        },
        {
            id: 'fakultas_id',
            label: 'fakultas',
            placeholder: 'Pilih fakultas',
            options: fakultas_id.map((fakultas) => ({
                value: fakultas.id.toString(),
                label: fakultas.nama_fakultas,
            })),
        },
        {
            id: 'kampus_id',
            label: 'kampus',
            placeholder: 'Pilih kampus',
            options: kampus_id.map((kampus) => ({
                value: kampus.id.toString(),
                label: kampus.nama,
            })),
        },
        {
            id: 'prodi_id',
            label: 'prodi',
            placeholder: 'Pilih prodi',
            options: prodi_id.map((prodi) => ({
                value: prodi.id.toString(),
                label: prodi.nama_prodi,
            })),
        },
    ];

    const menuCetakLaporan: MenuNode[] = [
        {
            type: 'group',
            items: [
                {
                    type: 'item',
                    label: 'Copy',
                    onSelect: () => alert('Copy clicked'),
                },
                {
                    type: 'item',
                    label: 'CSV',
                    onSelect: () => alert('CSV clicked'),
                },
                {
                    type: 'item',
                    label: 'Print',
                    onSelect: () => alert('Print clicked'),
                },
                {
                    type: 'item',
                    label: 'PDF',
                    onSelect: () => alert('PDF clicked'),
                },
                {
                    type: 'item',
                    label: 'Excel',
                    onSelect: () => alert('Excel clicked'),
                },
            ],
        },
    ];

    const listCetak: MenuNode[] = [
        {
            type: 'group',
            items: [
                {
                    type: 'item',
                    label: 'Nilai',
                    onSelect: () => alert('Cetak Nilai clicked'),
                },
                {
                    type: 'item',
                    label: 'List Nilai',
                    onSelect: () => alert('Cetak List Nilai clicked'),
                },
                {
                    type: 'item',
                    label: 'Detail Nilai',
                    onSelect: () => alert('Cetak Detail Nilai clicked'),
                },
            ],
        },
    ];

    return (
        <div className="bg-background">
            <Head title="Penilaian" />
            <div className="w-full">
                <Header title="Penilaian" />
            </div>

            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Filter Penilaian</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                        {filterConfigs.map((filter) => (
                            <ComboboxField
                                key={filter.id}
                                label={filter.label}
                                placeholder={filter.placeholder}
                                options={filter.options}
                                value={filters[filter.id]}
                                onChange={(value) => handleFilterChange(filter.id, value)}
                            />
                        ))}
                    </div>
                    <Button className="mt-4" onClick={onShowClick}>
                        Tampilkan
                    </Button>
                </CardContent>
            </Card>

            <Card className="m-6">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle>Daftar Penilaian</CardTitle>
                        <div>
                            <DynamicDropdown items={menuCetakLaporan} size="sm" triggerLabel="Cetak Laporan" align="end" />
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="-mt-4">
                    <TableFilter
                        withFilterPage={true}
                        currentPage={1}
                        perPage={10}
                        url={route('kapmb.setup-pmb.gelombang.index')}
                        placeholder="Cari Cetak Kartu uts..."
                    />
                    <TableCard className="mt-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-8">#</TableHead>
                                    <TableHead>Kode MK</TableHead>
                                    <TableHead>Dosen</TableHead>
                                    <TableHead>
                                        <InfoItem value="Kelas" />
                                    </TableHead>
                                    <TableHead>
                                        <InfoItem value="Hari" subvalue="ruang" />
                                    </TableHead>
                                    <TableHead>Jam</TableHead>
                                    <TableHead>Mhsw</TableHead>
                                    <TableHead>Hadir</TableHead>
                                    <TableHead>Penilaian</TableHead>
                                    <TableHead>Cetak</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {jadwal_kuliah.data.length > 0 ? (
                                    jadwal_kuliah.data.map((item, idx) => (
                                        <Fragment key={`uts-${idx}`}>
                                            <TableRow className="cursor-pointer hover:bg-muted/50">
                                                <TableCell className="px-3 text-center">{idx + 1}</TableCell>
                                                <TableCell>
                                                    <InfoItem value={`${item.mk_kode} - ${item.nama}`} subvalue={`${item.sks} sks`} />
                                                </TableCell>
                                                <TableCell>
                                                    <InfoItem value={`${item.dosen.name}`} subvalue={`${item.dosen.username}`} />
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-center space-x-2">
                                                        <InfoItem value={`${item.kelas.nama}`} subvalue={item.program.kode} />
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <InfoItem value={item.hari.nama} />
                                                </TableCell>
                                                <TableCell>
                                                    {item.jam_mulai} - {item.jam_selesai}
                                                </TableCell>
                                                <TableCell>
                                                    <InfoItem value={item.jumlah_mahasiswa} subvalue="-" />
                                                </TableCell>
                                                <TableCell>
                                                    <InfoItem value={item.kehadiran} subvalue="x" />
                                                </TableCell>
                                                <TableCell>
                                                    <DynamicDropdown items={listPenilaian(item)} triggerLabel="Input" triggerVariant="green" />
                                                </TableCell>
                                                <TableCell>
                                                    <DynamicDropdown items={listCetak} triggerLabel="Cetak" triggerVariant="yellow" />
                                                </TableCell>
                                            </TableRow>
                                        </Fragment>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={10} className="text-center">
                                            Data tidak ditemukan
                                        </TableCell>
                                    </TableRow>
                                )}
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
