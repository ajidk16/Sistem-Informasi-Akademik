'use client';

import { Header } from '@/components/header';
import { FilterSelectInput, SelectOption } from '@/components/shared/filter-select-input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCard, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { Search } from 'lucide-react';
import React, { Fragment, useState } from 'react';
import CariDosenModal from './cari-dosen-modal';

interface FiltersState {
    angkatan_id: string;
    kampus_id: string;
    prodi_id: string;
    kelas_id: string;
}

interface FilterConfig {
    id: keyof FiltersState;
    label: string;
    placeholder: string;
    options: SelectOption[];
}

const Index = () => {
    const [cariDosen, setCariDosen] = useState(false);
    const [filters, setFilters] = useState({
        angkatan_id: '',
        kampus_id: '',
        prodi_id: '',
        kelas_id: '',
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
            id: 'angkatan_id',
            label: 'Angkatan',
            placeholder: 'Pilih Angkatan',
            options: [],
        },
        {
            id: 'prodi_id',
            label: 'Prodi',
            placeholder: 'Pilih Prodi',
            options: [],
        },
        {
            id: 'kelas_id',
            label: 'Kelas',
            placeholder: 'Pilih Kelas',
            options: [],
        },
        {
            id: 'kampus_id',
            label: 'Kampus',
            placeholder: 'Pilih Kampus',
            options: [],
        },
    ];

    return (
        <div className="bg-background">
            <Head title="Set Dosen Penasehat" />
            <div className="w-full">
                <Header title="Set Dosen Penasehat" subtitle="Gunakan filter untuk menampilkan data dosen penasehat" />
            </div>

            <Card className="mx-4 my-6">
                <CardHeader>
                    <CardTitle>Filter Dosen Penasehat</CardTitle>
                </CardHeader>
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

            <Card className="mx-4 my-6">
                <CardHeader>
                    {/* <CardTitle>Data Dosen Penasehat</CardTitle> */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                            <Button className="bg-green-500 text-white hover:bg-green-500">Rekap PA</Button>
                            <Button className="bg-green-500 text-white hover:bg-green-500">Daftar PA Mahasiswa</Button>
                        </div>
                        <div className="flex items-center gap-1">
                            <Input placeholder="NIP" />
                            <Input placeholder="Nama dosen" />
                            <Button className="bg-yellow-500 text-white hover:bg-yellow-500" onClick={() => setCariDosen(true)}>
                                <Search size={16} /> Cari Dosen
                            </Button>
                            <Button variant="secondary">Reset</Button>
                            <Button variant="secondary">Set PA</Button>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="-mt-4">
                    {/* <TableFilter
                        withFilterPage={true}
                        currentPage={1}
                        perPage={10}
                        url={route('kapmb.setup-pmb.gelombang.index')}
                        placeholder="Cari mahasiswa..."
                    /> */}
                    <TableCard className="mt-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-8">#</TableHead>
                                    <TableHead>NPM/NIM</TableHead>
                                    <TableHead>Mahasiswa</TableHead>
                                    <TableHead>Kelas</TableHead>
                                    <TableHead>PA</TableHead>
                                    <TableHead>Cek</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody className="hidden">
                                <Fragment>
                                    <TableRow className="cursor-pointer hover:bg-muted/50">
                                        <TableCell className="text-center">{'-'}</TableCell>
                                        <TableCell>{'-'}</TableCell>
                                        <TableCell className="font-medium">{'-'}</TableCell>
                                        <TableCell>{'-'}</TableCell>
                                        <TableCell>{'-'}</TableCell>
                                        <TableCell>{'-'}</TableCell>
                                    </TableRow>
                                </Fragment>
                            </TableBody>
                        </Table>
                    </TableCard>
                </CardContent>
            </Card>

            <CariDosenModal open={cariDosen} onOpenChange={setCariDosen} />
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
