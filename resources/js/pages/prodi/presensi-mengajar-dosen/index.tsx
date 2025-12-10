'use client';

import { Header } from '@/components/header';
import { ComboboxField } from '@/components/shared/combobox-field';
import { FilterSelectInput, SelectOption } from '@/components/shared/filter-select-input';
import { InfoItem } from '@/components/shared/info-item';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { Fakultas } from '@/types/master-data/fakultas';
import { Kampus } from '@/types/master-data/kampus';
import { Prodi } from '@/types/master-data/prodi';
import { MengajarDosen } from '@/types/prodi/presensi-mengajar-dosen';
import { Head, router, usePage } from '@inertiajs/react';
import { Calculator, Link, Printer, Users } from 'lucide-react';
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
    mengajar_dosen: {
        data: MengajarDosen[];
    };
};

const Index = () => {
    const { mengajar_dosen, tahun_id, fakultas_id, kampus_id, prodi_id } = usePage<TypeData>().props;

    console.log('mengajar_dosen', mengajar_dosen.data);

    const [filters, setFilters] = useState({
        tahun_akademik_id: new URLSearchParams(window.location.search).get('tahun_akademik_id') || localStorage.getItem('tahun_akademik_id')  || '',
        prodi_id: new URLSearchParams(window.location.search).get('prodi_id') || localStorage.getItem('prodi_id')  || '',
        fakultas_id: new URLSearchParams(window.location.search).get('fakultas_id') || localStorage.getItem('fakultas_id')  || '',
        kampus_id: new URLSearchParams(window.location.search).get('kampus_id') || localStorage.getItem('kampus_id') || '',
        angkatan: new URLSearchParams(window.location.search).get('angkatan') || localStorage.getItem('angkatan') || '',
    });

    const handleFilterChange = (filterName: keyof typeof filters, value: string) => {
        setFilters((prevFilters) => ({
            ...prevFilters,
            [filterName]: value,
        }));
    };

    const onShowClick = () => {
        // console.log('Filters applied:', filters);
        const searchParams = new URLSearchParams();
        Object.entries(filters).forEach(([key, value]) => {
            if (value) {
                searchParams.append(key, value);
            }
        });

        router.get(window.location.pathname, Object.fromEntries(searchParams), {
            preserveState: true,
            replace: true,
        });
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

    return (
        <div className="bg-background">
            <Head title="Presensi Mengajar Dosen" />
            <div className="w-full">
                <Header title="Presensi Mengajar Dosen" subtitle="Gunakan untuk mencetak kartu ujian akhir semester" />
            </div>

            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Filter Akademik</CardTitle>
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
                        <CardTitle>Daftar Mahasiswa</CardTitle>
                        <div>
                            <FilterSelectInput
                                placeholder="Cetak"
                                options={[
                                    {
                                        value: 'copy',
                                        label: 'copy',
                                    },
                                    {
                                        value: 'CSV',
                                        label: 'CSV',
                                    },
                                    {
                                        value: 'print',
                                        label: 'print',
                                    },
                                    {
                                        value: 'PDF',
                                        label: 'PDF',
                                    },
                                    {
                                        value: 'Excel',
                                        label: 'Excel',
                                    },
                                ]}
                                value={filters.fakultas_id}
                                onChange={(value) => handleFilterChange('fakultas_id', value)}
                            />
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
                                    <TableHead>Jam</TableHead>
                                    <TableHead>Matkul</TableHead>
                                    <TableHead>Kelas</TableHead>
                                    <TableHead>Dosen</TableHead>
                                    <TableHead>
                                        <div className="flex flex-col items-center justify-center gap-1">
                                            <span>Mhs</span>
                                            <span>X</span>
                                            <span>Hdr</span>
                                        </div>
                                    </TableHead>
                                    <TableHead>Rekam Daftar hadir</TableHead>
                                    <TableHead>DPD/DPM/DPU/BKD</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {mengajar_dosen.data.length > 0 ? (
                                    mengajar_dosen?.data?.map((item, idx) => (
                                        <Fragment key={`uts-${idx}`}>
                                            <TableRow className="cursor-pointer hover:bg-muted/50">
                                                <TableCell className="px-3 text-center">{idx + 1}</TableCell>
                                                <TableCell>
                                                    <InfoItem
                                                        value={item.hari.nama}
                                                        subvalue={`${item.jam_mulai.slice(0, 5)}→${item.jam_selesai.slice(0, 5)}`}
                                                    />
                                                </TableCell>
                                                <TableCell>
                                                    <InfoItem value={['92 - MKK PPEM 012', 'oke']} subvalue="3" />
                                                </TableCell>
                                                <TableCell className="font-medium">
                                                    <InfoItem value={item.kelas.nama} subvalue={item.program.kode} />
                                                </TableCell>
                                                <TableCell>
                                                    <InfoItem value={item.dosen.name} subvalue={'M.M'} />
                                                </TableCell>
                                                <TableCell>
                                                    <InfoItem value={'20'} subvalue="x" />
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-center justify-center gap-1">
                                                        <Button
                                                            onClick={() => router.get(route('prodi.presensi-mengajar-dosen.edit', item?.uuid))}
                                                            className="bg-yellow-500 text-white hover:bg-yellow-500"
                                                        >
                                                            Isi Daftar Hadir
                                                        </Button>
                                                        <Button variant="info" size="icon">
                                                            <Users size={16} />
                                                        </Button>
                                                        <Button variant="outline" size="icon">
                                                            <Calculator size={16} />
                                                        </Button>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-center justify-center gap-1">
                                                        <Button className="bg-green-500 text-white hover:bg-green-500" size="icon">
                                                            <Printer size={16} />
                                                        </Button>
                                                        <Button variant="info" size="icon">
                                                            <Printer size={16} />
                                                        </Button>
                                                        <Button variant="outline" size="icon">
                                                            <Printer size={16} />
                                                        </Button>

                                                        <Button variant="outline" size="icon">
                                                            <Link size={16} />
                                                        </Button>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        </Fragment>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={8} className="text-center">
                                            Tidak ada data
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
