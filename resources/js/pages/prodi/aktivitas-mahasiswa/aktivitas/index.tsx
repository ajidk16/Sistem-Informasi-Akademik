'use client';

import { Header } from '@/components/header';
import { FilterSelectInput, SelectOption } from '@/components/shared/filter-select-input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import React, { useState } from 'react';
import AktivitasTabs from '../tabs';
import AddModal from './add-modal';

interface FiltersState {
    tahun_akademik_id: string;
}

interface FilterConfig {
    id: keyof FiltersState;
    label: string;
    placeholder: string;
    options: SelectOption[];
}

const Index = () => {
    const [open, setOpen] = useState(false);
    const [filters, setFilters] = useState({
        tahun_akademik_id: '',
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
            id: 'tahun_akademik_id',
            label: 'Tahun Akademik',
            placeholder: 'Pilih Tahun Akademik',
            options: [],
        },
    ];

    return (
        <div className="bg-background">
            <Head title="Aktivitas Mahasiswa" />
            <div className="w-full">
                <Header title="Aktivitas Mahasiswa" subtitle="Kelola aktivitas mahasiswa di kampus">
                    <Button variant="primary" onClick={() => setOpen(true)}>
                        <Plus size={16} /> Tambah Aktivitas
                    </Button>
                </Header>
            </div>

            <div className="m-4">
                <AktivitasTabs />
            </div>

            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Filter Aktivitas Mahasiswa</CardTitle>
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

            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Daftar Aktivitas Mahasiswa</CardTitle>
                    <p className="text-sm text-muted-foreground">Berikut adalah daftar aktivitas mahasiswa yang telah terdaftar.</p>
                </CardHeader>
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
                                    <TableHead>Jenis</TableHead>
                                    <TableHead>Judul</TableHead>
                                    <TableHead>Keterangan</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <TableRow>
                                    <TableCell>1</TableCell>
                                    <TableCell>Jenis Aktivitas</TableCell>
                                    <TableCell>Judul Aktivitas</TableCell>
                                    <TableCell>Keterangan</TableCell>
                                    <TableCell>Status</TableCell>
                                    <TableCell>Aksi</TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </TableCard>
                </CardContent>
            </Card>
            <AddModal open={open} onOpenChange={setOpen} />
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
