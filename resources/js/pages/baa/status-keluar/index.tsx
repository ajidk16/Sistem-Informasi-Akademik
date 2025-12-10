'use client';

import { Header } from '@/components/header';
import { SelectOption } from '@/components/shared/filter-select-input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableEmpty, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head, router, usePage, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Prodi } from '@/types/master-data/prodi';
import { Fakultas } from '@/types/master-data/fakultas';
import { Kampus } from '@/types/master-data/kampus';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { MahasiswaProsesStatus,MahasiswaProsesStatusLink } from '@/types/baa/mahasiswa-proses-status';
import { Edit, Plus, Printer } from 'lucide-react';
import React, { Fragment, useState,useCallback } from 'react';
import { ComboboxField } from '@/components/shared/combobox-field';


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



interface IndexProps extends PageProps {
    setup_fakultas: Fakultas[];
    setup_prodi: Prodi[];
    setup_kampus: Kampus[];
    setup_tahun_akademik: TahunAkademik[];
    status_keluar: {
        data: MahasiswaProsesStatus[];
        links: MahasiswaProsesStatusLink[]; // Adjust type as needed
        current_page: number;
        per_page: number;
    };
}

const Index = () => {
    const { setup_fakultas,status_keluar, setup_prodi, setup_kampus, setup_tahun_akademik } = usePage<IndexProps>().props;

    const [filters, setFilters] = useState<FiltersState>({
        tahun_akademik_id:  new URLSearchParams(window.location.search).get('tahun_akademik_id') || '',
        prodi_id:  new URLSearchParams(window.location.search).get('prodi_id') || '',
        kampus_id: new URLSearchParams(window.location.search).get('kampus_id') || '',
        fakultas_id: new URLSearchParams(window.location.search).get('fakultas_id') || '',
    });


    const handleFilterChange = (filterName: keyof typeof filters, value: string) => {
        setFilters((prevFilters) => ({
            ...prevFilters,
            [filterName]: value,
        }));
    };


    const handleFilterForm = useCallback(() => {
            // const params: {

            const searchParams = new URLSearchParams();
            Object.entries(filters).forEach(([key, val]) => {
                if (val && val !== '') {
                    searchParams.set(key, val);
                }
            });

            router.get(window.location.pathname, Object.fromEntries(searchParams), {
                preserveState: true,
                replace: true,
            });
        }, [filters]);

    const filterConfigs: FilterConfig[] = [
        {
            id: 'tahun_akademik_id',
            label: 'Tahun Akademik',
            placeholder: 'Pilih Tahun Akademik',
            options: setup_tahun_akademik.map((t) => ({
                value: t.id.toString(),
                label: `${t.nama_tahun_akademik}`,
            })),
        },
        {
            id: 'prodi_id',
            label: 'Program Studi',
            placeholder: 'Pilih Program Studi',
            options: setup_prodi.map((p) => ({
                value: p.id.toString(),
                label: `${p.nama_prodi}`,
            })),
        },
        {
            id: 'fakultas_id',
            label: 'Fakultas',
            placeholder: 'Pilih Fakultas',
            options: setup_fakultas.map((f) => ({
                value: f.id.toString(),
                label: `${f.nama_fakultas}`,
            })),
        },
        {
            id: 'kampus_id',
            label: 'Kampus',
            placeholder: 'Pilih Kampus',
            options: setup_kampus.map((k) => ({
                value: k.id.toString(),
                label: `${k.nama}`,
            })),
        },
    ];


    return (
        <div className="bg-background">
            <Head title="Status Keluar" />
            <div className="w-full">
                <Header title="Status Keluar" subtitle="Gunakan filter untuk menampilkan data mahasiswa">
                    <Button variant="outline" onClick={() => router.get(route('baa.status-keluar.create'))}>
                        <Plus size={16} />
                        Tambah Status Keluar
                    </Button>
                </Header>
            </div>

            <Card className="m-6">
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
                                searchPlaceholder={ `Cari ${filter.label.toLowerCase()}...`}
                                emptyMessage={ ` ${filter.label.toLowerCase()} Tidak ditemukan`}
                            />
                        ))}
                    </div>
                    <Button variant="outline" onClick={handleFilterForm}>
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
                        url={route('baa.status-keluar.index')}
                        placeholder="Cari mahasiswa..."
                    />
                    <TableCard className="mt-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-8">#</TableHead>
                                    <TableHead>SK | NIN</TableHead>
                                    <TableHead>NIM</TableHead>
                                    <TableHead>Nama</TableHead>
                                    <TableHead>TTL</TableHead>
                                    <TableHead>JK</TableHead>
                                    <TableHead>Prodi</TableHead>
                                    <TableHead>Tahun Proses</TableHead>
                                    <TableHead>Status Baru</TableHead>
                                    <TableHead>Status Lama</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                 {status_keluar.data.length === 0 ? (
                                                                    <TableEmpty colSpan={11} message={'Tidak ada data'}/>
                                                                ) : (
                                status_keluar.data.map((mahasiswa, idx) => (
                                    <Fragment key={mahasiswa.id}>
                                        <TableRow  className="cursor-pointer hover:bg-muted/50">
                                            <TableCell className="text-center">{idx + 1}</TableCell>
                                            <TableCell>{mahasiswa.sk}</TableCell>
                                            <TableCell className="font-medium">{mahasiswa.mahasiswa.nim}</TableCell>
                                            <TableCell className="font-medium">{mahasiswa.mahasiswa.nama}</TableCell>
                                            <TableCell>{mahasiswa.mahasiswa.biodata.tempat_lahir } <br />
                                            {mahasiswa.mahasiswa.biodata.tanggal_lahir}
                                            </TableCell>
                                            <TableCell>{mahasiswa.mahasiswa.biodata.jenis_kelamin}</TableCell>
                                            <TableCell>{mahasiswa.mahasiswa.prodi.nama_prodi}</TableCell>
                                            <TableCell>{mahasiswa.tahun_akademik.tahun}</TableCell>
                                            <TableCell>{mahasiswa.status_baru.nama}</TableCell>
                                            <TableCell>{mahasiswa.status_lama.nama}</TableCell>
                                            <TableCell>
                                                <div className="mx-2 flex items-center gap-2">
                                                    <Link href={route('baa.status-keluar.edit', mahasiswa.id)} aria-label="Edit">
                                                        <Edit size={16} />
                                                    </Link>
                                                    <Printer size={16} />
                                                </div>
                                            </TableCell>
                                        </TableRow>


                                    </Fragment>
                                ))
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
