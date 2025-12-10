'use client';

import { Header } from '@/components/header';
import { ComboboxField } from '@/components/shared/combobox-field';
import { SelectOption } from '@/components/shared/filter-select-input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Table, TableBody, TableCard, TableCell, TableEmpty, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { usePage,router } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Prodi } from '@/types/master-data/prodi';
import { Fakultas } from '@/types/master-data/fakultas';
import { Kampus } from '@/types/master-data/kampus';
import { ChevronDown, ChevronUp, GraduationCap, Building, Users, MapPin } from 'lucide-react';
import React, { Fragment, useState,useCallback } from 'react';
import { AsyncComboboxField } from '@/components/shared/async-combobox-field';
import { StatusMahasiswa } from '@/types/master-data/referensi/status-mahasiswa';
import axios from 'axios';
import { Mahasiswa } from '@/types/mahasiswa/mahasiswa';



interface FiltersState {
    status_mahasiswa_id: string;
    prodi_id: string;
    fakultas_id: string;
    kampus_id: string;
    mahasiswa_id: string;
}

interface FilterConfig {
    id: keyof FiltersState;
    label: string;
    placeholder: string;
    options: SelectOption[];
}

// Define page props for setup lists passed from server
interface IndexProps extends PageProps {
    setup_fakultas: Fakultas[];
    setup_kampus: Kampus[];
    status_mahasiswa: StatusMahasiswa[];
    mahasiswa: {
        data: Mahasiswa[];
        current_page: number;
        last_page: number;
    };
}

const Index = () => {
    // Read setup lists from server props
    const { setup_fakultas, setup_kampus, status_mahasiswa,mahasiswa } = usePage<IndexProps>().props;
    const [prodi, setProdi] = useState<Prodi[]>([]);
    const [filters, setFilters] = useState<FiltersState>({
        mahasiswa_id:  new URLSearchParams(window.location.search).get('mahasiswa_id') || localStorage.getItem('mahasiswa_id') || '',
        status_mahasiswa_id:  new URLSearchParams(window.location.search).get('status_mahasiswa_id') || localStorage.getItem('status_mahasiswa_id') || '',
        prodi_id:  new URLSearchParams(window.location.search).get('prodi_id') || localStorage.getItem('prodi_id') || '',
        kampus_id: new URLSearchParams(window.location.search).get('kampus_id') || localStorage.getItem('kampus_id') || '',
        fakultas_id: new URLSearchParams(window.location.search).get('fakultas_id') || localStorage.getItem('fakultas_id') || '',
    });

    const [selectedMahasiswa, setSelectedMahasiswa] = useState<string>(new URLSearchParams(window.location.search).get('mahasiswa_id') || '');

    // Add missing handler used by AsyncComboboxField
    const handleMahasiswaSelect = (mahasiswaId: string) => {
        setSelectedMahasiswa(mahasiswaId);
        setFilters((prev) => ({ ...prev, mahasiswa_id: mahasiswaId }));
    };

    const [openRowId, setOpenRowId] = useState<string | null>(null);

    const handleToggleRow = (rowId: string) => {
        setOpenRowId(openRowId === rowId ? null : rowId);
    };

    const handleFilterChange = (filterName: keyof typeof filters, value: string) => {
        setFilters((prevFilters) => ({
            ...prevFilters,
            [filterName]: value,
        }));
        const nextFilters = {
                        ...filters,
                        [filterName]: value,
                    };

            if (nextFilters.fakultas_id !== '') {
                axios
                    .get(route('master-data.prodi.filter'), {
                        params: {
                            fakultas_id: nextFilters.fakultas_id,
                        },
                    })
                    .then((response) => {
                        setProdi(response.data);
                    });
            }else{
                  setProdi([]);
            }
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


    // Handler functions untuk dropdown actions
    // TODO: Replace simulation with actual API calls to backend
    const handleProdiProcess = async (mahasiswaId: string) => {
            router.get(route('baa.pindah-internal.prodi', mahasiswaId));
    };

    const handleProgramProcess = async (mahasiswaId: string) => {
        // Build params object from current filters (only include non-empty values)
        const params: Record<string, string> = {};
        Object.entries(filters).forEach(([key, val]) => {
            if (val && val !== '') {
                params[key] = val as string;
            }
        });

        // Navigate to the program route and include current filters as query params
        router.get(route('baa.pindah-internal.program', mahasiswaId), params, {
            preserveState: true,
        });
    };

    const handleKelompokProcess = async (mahasiswaId: string) => {
          const params: Record<string, string> = {};
        Object.entries(filters).forEach(([key, val]) => {
            if (val && val !== '') {
                params[key] = val as string;
            }
        });

        // Navigate to the program route and include current filters as query params
        router.get(route('baa.pindah-internal.kelompok', mahasiswaId), params, {
            preserveState: true,
        });
    };

    const handleKampusProcess = async (mahasiswaId: string) => {
        const params: Record<string, string> = {};
        Object.entries(filters).forEach(([key, val]) => {
            if (val && val !== '') {
                params[key] = val as string;
            }
        });

        // Navigate to the program route and include current filters as query params
        router.get(route('baa.pindah-internal.kampus', mahasiswaId), params, {
            preserveState: true,
        });

    };

    const filterConfigs: FilterConfig[] = [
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
            id: 'status_mahasiswa_id',
            label: 'Status Mahasiswa',
            placeholder: 'Status Mahasiswa',
            options: status_mahasiswa.map((t) => ({
                value: t.id.toString(),
                label: `${t.nama}`,
            })),
        },
        {
            id: 'prodi_id',
            label: 'Program Studi',
            placeholder: 'Pilih Program Studi',
            options: prodi.map((p) => ({
                value: p.id.toString(),
                label: `${p.nama_prodi}`,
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
            <Head title="Pindah Internal" />
            <div className="w-full">
                <Header title="Pindah Internal" subtitle="Gunakan filter untuk menampilkan data mahasiswa" />
            </div>

            <Card className="m-6">
                <CardContent>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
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

                     <div className="grid grid-cols-1 gap-4 my-5 sm:grid-cols-1">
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
                        url={route('baa.pindah-internal.index')}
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
                                    <TableHead>Status Awal</TableHead>
                                    <TableHead>Status Mahasiswa</TableHead>
                                    <TableHead>Nohp</TableHead>
                                    <TableHead>Email</TableHead>
                                    <TableHead>Total MK | SKS | TSKS</TableHead>
                                    <TableHead>Konversi MK Internal</TableHead>
                                    <TableHead>Proses</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {mahasiswa.data.length === 0 ? (
                                                                    <TableEmpty colSpan={11} message={"Tidak ada data"}/>
                                                                ) : (
                                mahasiswa.data.map((mahasiswa) => (
                                    <Fragment key={mahasiswa.id}>
                                        <TableRow onClick={() => handleToggleRow(mahasiswa.id)} className="cursor-pointer hover:bg-muted/50">
                                            <TableCell className="text-center">
                                                {openRowId === mahasiswa.id ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                                            </TableCell>
                                            <TableCell>{mahasiswa.nim}</TableCell>
                                            <TableCell className="font-medium">{mahasiswa.nama}</TableCell>
                                            <TableCell>{mahasiswa.prodi.nama_prodi}</TableCell>
                                            <TableCell>{mahasiswa.status_awal.nama}</TableCell>
                                            <TableCell>{mahasiswa.status_mahasiswa.nama}</TableCell>
                                            <TableCell>{mahasiswa.biodata.whatsapp}</TableCell>
                                            <TableCell>{mahasiswa.biodata.email}</TableCell>
                                            <TableCell>{mahasiswa.prodi_id}</TableCell>
                                            <TableCell>{mahasiswa.prodi_id}</TableCell>
                                            <TableCell>
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            className="bg-green-500 text-white hover:bg-green-600 border-green-500"
                                                            onClick={(e) => e.stopPropagation()}
                                                        >
                                                            Ajukan
                                                            <ChevronDown className="ml-2 h-4 w-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end" className="w-48">
                                                        <DropdownMenuLabel>Pilih Proses</DropdownMenuLabel>
                                                        <DropdownMenuSeparator />
                                                        <DropdownMenuItem
                                                            onClick={() => handleProdiProcess(mahasiswa.uuid)}
                                                            className="cursor-pointer"
                                                        >
                                                            <GraduationCap className="mr-2 h-4 w-4" />
                                                            Prodi
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem
                                                            onClick={() => handleProgramProcess(mahasiswa.uuid)}
                                                            className="cursor-pointer"
                                                        >
                                                            <Building className="mr-2 h-4 w-4" />
                                                            Program
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem
                                                            onClick={() => handleKelompokProcess(mahasiswa.uuid)}
                                                            className="cursor-pointer"
                                                        >
                                                            <Users className="mr-2 h-4 w-4" />
                                                            Kelompok
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem
                                                            onClick={() => handleKampusProcess(mahasiswa.uuid)}
                                                            className="cursor-pointer"
                                                        >
                                                            <MapPin className="mr-2 h-4 w-4" />
                                                            Kampus
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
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
