'use client';

import { Header } from '@/components/header';
import { ComboboxField } from '@/components/shared/combobox-field';
import { SelectOption } from '@/components/shared/filter-select-input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { Kampus } from '@/types/master-data/kampus';
import { Kelompok } from '@/types/master-data/kelompok';
import { KegiatanResponse } from '@/types/prodi/kegiatan-akademik/kegiatan';
import { Head } from '@inertiajs/react';
import axios from 'axios';
import { ChevronDown, ChevronUp } from 'lucide-react';
import React, { Fragment, useState } from 'react';
import KegiatanAkademikTabs from '../tabs';

interface FiltersState {
    tahun_akademik_id: string;
    kegiatan_id: string;
    kelompok_id: string;
    kampus_id: string;
}

interface FilterConfig {
    id: keyof FiltersState;
    label: string;
    placeholder: string;
    options: SelectOption[];
}
interface PenilaianProps {
    tahun_id: TahunAkademik[];
    kampus_id: Kampus[];
    setup_kegiatan_akademik: KegiatanResponse[];
}
const Index = ({ tahun_id, kampus_id }: PenilaianProps) => {
    const [filters, setFilters] = useState({
        tahun_akademik_id: '',
        kelompok_id: '',
        kegiatan_id: '',
        kampus_id: '',
    });

    const [openRowId] = useState<string | null>(null);

    const [kegiatanId, setKegiatanId] = useState<KegiatanResponse[]>([]);
    const [kelompokId, setKelompokId] = useState<Kelompok[]>([]);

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

    const onShowClick = () => {
        console.log('Filters applied:', filters);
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

    const totalColumns = 11;

    return (
        <div className="bg-background">
            <Head title="Prodi Penilaian" />
            <div className="w-full">
                <Header title="Prodi Penilaian" subtitle="Gunakan filter untuk menampilkan data mahasiswa" />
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
                                value={filters[filter.id]}
                                onChange={(value) => handleFilterChange(filter.id, value)}
                                searchPlaceholder={`Cari ${filter.label.toLowerCase()}...`}
                                emptyMessage={` ${filter.label.toLowerCase()} Tidak ditemukan`}
                            />
                        ))}
                    </div>
                    <Button variant="outline" onClick={onShowClick}>
                        Tampilkan
                    </Button>
                </CardContent>
            </Card>

            <Card className="m-6 hidden">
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
                                    <TableHead>PMB</TableHead>
                                    <TableHead>NPM</TableHead>
                                    <TableHead>Prodi</TableHead>
                                    <TableHead>Nama</TableHead>
                                    <TableHead>Status Awal</TableHead>
                                    <TableHead>Kelulusan PMB</TableHead>
                                    <TableHead>Formulir</TableHead>
                                    <TableHead>Program</TableHead>
                                    <TableHead>Kampus</TableHead>
                                    <TableHead>Bipot</TableHead>
                                    <TableHead>Bayar</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <Fragment>
                                    <TableRow className="cursor-pointer hover:bg-muted/50">
                                        <TableCell className="text-center">
                                            {openRowId ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                                        </TableCell>
                                        <TableCell>-</TableCell>
                                        <TableCell className="font-medium">-</TableCell>
                                        <TableCell>-</TableCell>
                                        <TableCell>-</TableCell>
                                        <TableCell>-</TableCell>
                                        <TableCell>-</TableCell>
                                        <TableCell>-</TableCell>
                                        <TableCell>-</TableCell>
                                        <TableCell>-</TableCell>
                                        <TableCell>-</TableCell>
                                        <TableCell>-</TableCell>
                                    </TableRow>

                                    {openRowId && (
                                        <TableRow className="bg-muted hover:bg-muted">
                                            <TableCell colSpan={totalColumns} className="p-4">
                                                <Accordion type="single" collapsible defaultValue="item-1">
                                                    <AccordionItem value="item-1">
                                                        <AccordionTrigger className="font-semibold">Informasi Kontak & Alamat</AccordionTrigger>
                                                        <AccordionContent>
                                                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                                                <div className="flex flex-col">
                                                                    <span className="text-xs font-medium text-muted-foreground">Email</span>
                                                                    <span>-</span>
                                                                </div>
                                                                <div className="flex flex-col">
                                                                    <span className="text-xs font-medium text-muted-foreground">Telepon</span>
                                                                    <span>-</span>
                                                                </div>
                                                                <div className="col-span-full flex flex-col">
                                                                    <span className="text-xs font-medium text-muted-foreground">Alamat</span>
                                                                    <span>-</span>
                                                                </div>
                                                            </div>
                                                        </AccordionContent>
                                                    </AccordionItem>

                                                    <AccordionItem value="item-2">
                                                        <AccordionTrigger className="font-semibold">Catatan Verifikator</AccordionTrigger>
                                                        <AccordionContent>
                                                            <p className="text-sm">-</p>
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
