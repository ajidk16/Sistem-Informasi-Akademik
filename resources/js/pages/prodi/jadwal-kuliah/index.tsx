'use client';

import { ActionButton } from '@/components/action-button';
import { Header } from '@/components/header';
import PagePagination from '@/components/page-pagination';
import { ComboboxField } from '@/components/shared/combobox-field';
import { SelectOption } from '@/components/shared/filter-select-input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { Kampus } from '@/types/master-data/kampus';
import { Kurikulum } from '@/types/master-data/matakuliah/kurikulum';
import { Prodi } from '@/types/master-data/prodi';
import { Program } from '@/types/master-data/program';
import { Hari } from '@/types/master-data/referensi/hari';
import { JadwalKuliah } from '@/types/prodi/jadwal-kuliah';
import { mapPaginationData, usePermissionsMap } from '@/utils';
import { Head, router } from '@inertiajs/react';
import { ArrowRight, Plus } from 'lucide-react';
import React, { Fragment, useState } from 'react';

interface FiltersState {
    tahun_akademik_id: string;
    kampus_id: string;
    prodi_id: string;
    program_id: string;
    kurikulum_id: string;
    hari_id: string;
}

interface FilterConfig {
    id: keyof FiltersState;
    label: string;
    placeholder: string;
    options: SelectOption[];
}

type IndexProps = {
    jadwalKuliah: {
        data: JadwalKuliah[];
    };
    currentPage: number;
    perPage: number;
    tahun_id: TahunAkademik[];
    kampus: Kampus[];
    prodi: Prodi[];
    program: Program[];
    kurikulum: Kurikulum[];
    hari: Hari[];
};

const Index = ({ jadwalKuliah, currentPage, perPage, tahun_id, kampus, prodi, program, kurikulum, hari }: IndexProps) => {
    const [filters, setFilters] = useState({
        tahun_akademik_id: new URLSearchParams(window.location.search).get('tahun_akademik_id') || localStorage.getItem('tahun_akademik_id') || '',
        kampus_id: new URLSearchParams(window.location.search).get('kampus_id') || localStorage.getItem('kampus_id') || '',
        prodi_id: new URLSearchParams(window.location.search).get('prodi_id') || localStorage.getItem('prodi_id') || '',
        program_id: new URLSearchParams(window.location.search).get('program_id') || localStorage.getItem('program_id') || '',
        kurikulum_id: new URLSearchParams(window.location.search).get('kurikulum_id') || localStorage.getItem('kurikulum_id')|| '',
        hari_id: new URLSearchParams(window.location.search).get('hari_id') || localStorage.getItem('hari_id') || '',
    });

    const paginationData = mapPaginationData(jadwalKuliah);

    const handleFilterChange = (filterName: keyof typeof filters, value: string) => {
        setFilters((prevFilters) => ({
            ...prevFilters,
            [filterName]: value,
        }));
    };

    const permissions = usePermissionsMap(['prodi.jadwal-kuliah.create', 'prodi.jadwal-kuliah.update', 'prodi.jadwal-kuliah.delete']);

    const onShowClick = () => {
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
            placeholder: 'Pilih tahun akademik',
            options: tahun_id.map((tahun) => ({
                value: tahun.id.toString(),
                label: tahun.nama_tahun_akademik,
            })),
        },
        {
            id: 'prodi_id',
            label: 'Prodi',
            placeholder: 'Pilih prodi',
            options: prodi.map((item) => ({
                value: item?.id.toString(),
                label: item?.nama_prodi,
            })),
        },
        {
            id: 'program_id',
            label: 'Program',
            placeholder: 'Pilih program',
            options: program.map((item) => ({
                value: item?.id.toString(),
                label: item?.nama,
            })),
        },
        {
            id: 'kampus_id',
            label: 'Kampus',
            placeholder: 'Pilih kampus',
            options: kampus.map((item) => ({
                value: item?.id.toString(),
                label: item?.nama,
            })),
        },
        {
            id: 'kurikulum_id',
            label: 'Kurikulum',
            placeholder: 'Pilih kurikulum',
            options: kurikulum.map((item) => ({
                value: item?.id.toString(),
                label: item?.nama,
            })),
        },
        {
            id: 'hari_id',
            label: 'hari',
            placeholder: 'Pilih hari',
            options: hari.map((item) => ({
                value: item?.id.toString(),
                label: item?.nama,
            })),
        },
    ];

    const params: Record<string, string> = {};
    Object.entries(filters).forEach(([key, val]) => {
        if (val && val !== '') {
            params[key] = val as string;
        }
    });

    const handleEdit = (item: JadwalKuliah) => {
        const params: Record<string, string> = {};
        Object.entries(filters).forEach(([key, val]) => {
            if (val && val !== '') {
                params[key] = val as string;
            }
        });

        router.get(route('prodi.jadwal-kuliah.edit', item?.id), params, {
            preserveState: true,
            replace: true,
        });
    };

    const handleTambahJadwal = () => {
        router.get(route('prodi.jadwal-kuliah.create'), {
            ...filters,
        });
    };

    return (
        <div className="bg-background">
            <Head title="Jadwal Kuliah" />
            <div className="w-full">
                <Header title="Jadwal Kuliah" subtitle="Gunakan filter untuk menampilkan data jadwal kuliah">
                    {permissions['prodi.jadwal-kuliah.create'] && (
                        <Button onClick={handleTambahJadwal}>
                            <Plus size={16} />
                            Tambah Jadwal Kuliah
                        </Button>
                    )}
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
                            />
                        ))}
                    </div>
                    <Button onClick={onShowClick}>Tampilkan</Button>
                </CardContent>
            </Card>

            <Card className="m-6">
                <CardContent className="-mt-4">
                    <TableFilter
                        withFilterPage={true}
                        currentPage={currentPage}
                        perPage={perPage}
                        url={route('prodi.jadwal-kuliah.index')}
                        placeholder="Cari jadwal kuliah..."
                    />
                    <TableCard className="mt-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-8">#</TableHead>
                                    <TableHead>Ruang</TableHead>
                                    <TableHead>Informasi Matkul</TableHead>
                                    <TableHead>Kelas</TableHead>
                                    <TableHead>Dosen</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {jadwalKuliah.data.length > 0 ? (
                                    jadwalKuliah.data.map((item, idx) => (
                                        <Fragment key={item?.id}>
                                            <TableRow className="cursor-pointer hover:bg-muted/50">
                                                <TableCell className="text-center">{idx + 1}</TableCell>
                                                <TableCell>
                                                    <div className="flex items-start text-base">
                                                        {item?.ruang?.kode} <span className="text-xs capitalize">{item?.program.kode}</span>
                                                    </div>
                                                    <div className="flex gap-2 text-xs">
                                                        {item?.jam_mulai.slice(0, 5)} <ArrowRight size={16} />
                                                        {item?.jam_selesai.slice(0, 5)}
                                                    </div>
                                                </TableCell>
                                                <TableCell className="flex items-center gap-1 font-medium">
                                                    {item?.mk_kode}
                                                    <Badge className="bg-green-500 text-white">{item?.sks} sks</Badge> {item?.nama}
                                                </TableCell>
                                                <TableCell>
                                                    <div className="item-center flex flex-col justify-center gap-1 capitalize">
                                                        {`${item?.hari.nama} - ${item?.kelas.nama}`}
                                                    </div>
                                                    <div className="flex items-center gap-1 text-xs">
                                                        {item?.kelas.kapasitas_min} <ArrowRight size={16} /> {item?.kelas.kapasitas_max}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-start justify-center gap-0.5">
                                                        {item?.dosen?.name} <span className="text-[10px]">{item?.dosen?.username}</span>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    {permissions['prodi.jadwal-kuliah.update'] && (
                                                        <ActionButton
                                                            permissionPrefix="prodi.jadwal-kuliah"
                                                            isModal={true}
                                                            actionEdit={() => handleEdit(item)}
                                                        />
                                                    )}
                                                </TableCell>
                                            </TableRow>
                                        </Fragment>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={6} className="text-center">
                                            Tidak ada data jadwal kuliah
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableCard>
                    <PagePagination data={paginationData} />
                </CardContent>
            </Card>
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
