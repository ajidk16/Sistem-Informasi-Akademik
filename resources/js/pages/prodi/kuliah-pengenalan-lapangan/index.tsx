'use client';

import { Header } from '@/components/header';
import { ComboboxField } from '@/components/shared/combobox-field';
import { FilterSelectInput, SelectOption } from '@/components/shared/filter-select-input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { Printer, RefreshCcw, Venus } from 'lucide-react';
import React, { Fragment, useState } from 'react';

interface FiltersState {
    tahun_id: string;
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

const Index = () => {
    const [filters, setFilters] = useState({
        tahun_id: '',
        prodi_id: '',
        fakultas_id: '',
        kampus_id: '',
        angkatan: '',
    });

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
            id: 'tahun_id',
            label: 'Tahun Akademik',
            placeholder: 'Pilih Tahun Akademik',
            options: [],
        },
        {
            id: 'fakultas_id',
            label: 'fakultas',
            placeholder: 'Pilih fakultas',
            options: [],
        },
        {
            id: 'kampus_id',
            label: 'kampus',
            placeholder: 'Pilih kampus',
            options: [],
        },
        {
            id: 'prodi_id',
            label: 'prodi',
            placeholder: 'Pilih prodi',
            options: [],
        },
    ];

    return (
        <div className="bg-background">
            <Head title="Cetak Kartu UAS" />
            <div className="w-full">
                <Header title="Cetak Kartu UAS" subtitle="Gunakan untuk mencetak kartu ujian akhir semester" />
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
                    <ComboboxField
                        label="Angkatan"
                        placeholder="Pilih Angkatan"
                        options={[]}
                        value={filters.angkatan}
                        onChange={(value) => handleFilterChange('angkatan', value)}
                    />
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
                                        <div className="flex flex-col gap-1">
                                            <span>Mahasiswa</span>
                                            <span>X</span>
                                            <span>Hadir</span>
                                        </div>
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <Fragment>
                                    <TableRow className="cursor-pointer hover:bg-muted/50">
                                        <TableCell className="px-3 text-center">{1}</TableCell>
                                        <TableCell>23010113</TableCell>
                                        <TableCell className="font-medium">
                                            <div className="flex items-start gap-2">
                                                <Avatar>
                                                    <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                                                    <AvatarFallback>CN</AvatarFallback>
                                                </Avatar>
                                                <h4>Dkaji</h4>
                                                <Button variant="outline" size="icon">
                                                    <Venus size={16} />
                                                </Button>
                                            </div>
                                        </TableCell>
                                        <TableCell>BISNIS DIGITAL-BD-D4</TableCell>
                                        <TableCell>
                                            <Button variant="outline" type="button" size="icon">
                                                <Printer size={16} />
                                            </Button>
                                        </TableCell>
                                        <TableCell>
                                            <Button variant="outline" type="button" size="icon">
                                                <RefreshCcw size={16} />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                </Fragment>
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
