'use client';

import { Header } from '@/components/header';
import { SelectOption } from '@/components/shared/filter-select-input';
import { ToggleField } from '@/components/shared/toggle-field';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { Kampus } from '@/types/master-data/kampus';
import { Kelompok } from '@/types/master-data/kelompok';
import { Errors, KegiatanResponse } from '@/types/prodi/kegiatan-akademik/kegiatan';
import { Presensi } from '@/types/prodi/kegiatan-akademik/presensi';
import { ComboboxField } from '@/components/shared/combobox-field';

import { Head, router } from '@inertiajs/react';
import axios from 'axios';
import React, { Fragment, useState,useEffect } from 'react';
import { toast } from 'sonner';
import KegiatanAkademikTabs from '../tabs';

interface FiltersState {
    tahun_akademik_id: string;
    kegiatan_id: string;
    kampus_id: string;
    kelompok_id: string;
}

interface FilterConfig {
    id: keyof FiltersState;
    label: string;
    placeholder: string;
    options: SelectOption[];
}

interface PresensiProps {
    presensi: {
        data: Presensi[];
    };
    tahun_id: TahunAkademik[];
    kampus_id: Kampus[];
    setup_kegiatan_akademik: KegiatanResponse[];
}

const Index = ({ presensi, tahun_id, kampus_id }: PresensiProps) => {
    const [filters, setFilters] = useState({
        tahun_akademik_id: new URLSearchParams(window.location.search).get('tahun_akademik_id') || localStorage.getItem('tahun_akademik_id'),
        kegiatan_id: new URLSearchParams(window.location.search).get('kegiatan_id') || localStorage.getItem('kegiatan_id'),
        kampus_id: new URLSearchParams(window.location.search).get('kampus_id') || localStorage.getItem('kampus_id'),
        kelompok_id: new URLSearchParams(window.location.search).get('kelompok_id') || localStorage.getItem('kelompok_id'),
    });

    const [kegiatanId, setKegiatanId] = useState<KegiatanResponse[]>([]);
    const [kelompokId, setKelompokId] = useState<Kelompok[]>([]);

    useEffect(() => {
        // kalau ada tahun_akademik_id → fetch kegiatan
        if (filters.tahun_akademik_id) {
            axios
                .get(route("prodi.kegiatan-akademik.kegiatan.filter"), {
                    params: { tahun_akademik_id: filters.tahun_akademik_id },
                })
                .then((res) => setKegiatanId(res.data.data ?? []))
                .catch((e) => console.error(e));
        }

        // kalau ada kampus_id & kegiatan_id → fetch kelompok
        if (filters.kampus_id && filters.kegiatan_id) {
            axios
                .get(route("prodi.kegiatan-akademik.kelompok.filter"), {
                    params: {
                        kampus_id: filters.kampus_id,
                        kegiatan_id: filters.kegiatan_id,
                    },
                })
                .then((res) => setKelompokId(res.data.data ?? []))
                .catch((e) => console.error(e));

        }
    }, [filters.tahun_akademik_id, filters.kampus_id, filters.kegiatan_id]);
    const handleFilterChange = (filterName: keyof typeof filters, value: string) => {
        setFilters((prevFilters) => ({
            ...prevFilters,
            [filterName]: value,
        }));

        const nextFilters = {
            ...filters,
            [filterName]: value,
        };

        if (nextFilters.tahun_akademik_id !== '') {
            axios
                .get(route('prodi.kegiatan-akademik.kegiatan.filter'), {
                    params: {
                        tahun_akademik_id: nextFilters.tahun_akademik_id,
                    },
                })
                .then((response) => {
                    setKegiatanId(response.data.data);
                });
        }

        if (nextFilters.kampus_id !== '' && nextFilters.kegiatan_id) {
            axios
                .get(route('prodi.kegiatan-akademik.kelompok.filter'), {
                    params: {
                        kampus_id: nextFilters.kampus_id,
                        kegiatan_id: nextFilters.kegiatan_id,
                    },
                })
                .then((response) => {
                    setKelompokId(response.data.data);
                });
        }
    };

    const handleFilterForm = () => {
        router.get(
            window.location.pathname,
            {
                kelompok_id: filters.kelompok_id,
                kampus_id: filters.kampus_id,
                kegiatan_id: filters.kegiatan_id,
                tahun_akademik_id: filters.tahun_akademik_id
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
            id: 'kegiatan_id',
            label: 'Kegiatan',
            placeholder: 'Pilih Kegiatan',
            options: kegiatanId?.map((kegiatan) => ({
                value: kegiatan.id.toString(),
                label: `${kegiatan.nama}`,
            })),
        },
        {
            id: 'kampus_id',
            label: 'Kampus',
            placeholder: 'Pilih Kampus',
            options: kampus_id.map((kampus) => ({
                value: kampus.id.toString(),
                label: kampus.nama,
            })),
        },
        {
            id: 'kelompok_id',
            label: 'Kelompok Kegiatan',
            placeholder: 'Pilih Kelompok Kegiatan',
            options: kelompokId?.map((kelompok) => ({
                value: kelompok.id.toString(),
                label: `${kelompok.nama}`,
            })),
        },
    ];

    const handleToggleHadir = (data: Presensi) => {
        const options = {
            onSuccess: () => {
                toast.success('Kehadiran berhasil diperbarui');
            },
            onError: (errors:Errors) => {
                toast.error('Terjadi kesalahan saat menyimpan Kehadiran', {
                    description: errors[Object.keys(errors)[0]],
                });
            },
            preserveScroll: true,
        };
        router.put(
            route('prodi.kegiatan-akademik.presensi.update', data.id),
            {
                kegiatan_kelompok_id: filters.kelompok_id,
                nama: data.nama,
                sebagai: data.sebagai,
                hadir: !data.hadir,
            },
            options,
        );
    };

    return (
        <div className="bg-background">
            <Head title="Prodi Presensi" />
            <div className="w-full">
                <Header title="Prodi Presensi" subtitle="Gunakan filter untuk menampilkan data mahasiswa" />
            </div>

            <div className="m-6">
                <KegiatanAkademikTabs />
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
                                    value={filters[filter.id] || ''}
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
                        url={route('kapmb.setup-pmb.gelombang.index')}
                        placeholder="Cari mahasiswa..."
                    />
                    <TableCard className="mt-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-8">#</TableHead>
                                    <TableHead>Nama</TableHead>
                                    <TableHead>Kehadiran</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {presensi.data.length > 0 ? (
                                    presensi.data.map((mahasiswa, idx) => (
                                        <Fragment key={`mahasiswa-${idx}`}>
                                            <TableRow className="cursor-pointer hover:bg-muted/50">
                                                <TableCell className="text-center">{idx + 1}</TableCell>
                                                <TableCell>{mahasiswa.nama}</TableCell>
                                                <TableCell>
                                                    <ToggleField
                                                        name={`hadir-${mahasiswa.id}`}
                                                        checked={mahasiswa.hadir}
                                                        onChange={() => handleToggleHadir(mahasiswa)}
                                                    />
                                                </TableCell>
                                            </TableRow>
                                        </Fragment>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={3} className="text-center">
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
