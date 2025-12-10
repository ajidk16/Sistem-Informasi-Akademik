'use client';

import { Header } from '@/components/header';
import { ComboboxField } from '@/components/shared/combobox-field';
import { SelectOption } from '@/components/shared/filter-select-input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { Kampus } from '@/types/master-data/kampus';
import { Kelompok } from '@/types/master-data/kelompok';
import { KegiatanResponse } from '@/types/prodi/kegiatan-akademik/kegiatan';
import { Presensi } from '@/types/prodi/kegiatan-akademik/presensi';
import { Head, router } from '@inertiajs/react';
import axios from 'axios';
import { Printer } from 'lucide-react';
import React, { Fragment, useEffect, useState } from 'react';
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

interface SertifikatProps {
    presensi: {
        data: Presensi[];
    };
    tahun_id: TahunAkademik[];
    kampus_id: Kampus[];
}

const Index = ({ presensi, tahun_id, kampus_id }: SertifikatProps) => {
    const url = new URLSearchParams(window.location.search);
    const [filters, setFilters] = useState({
        tahun_akademik_id: url.get('tahun_akademik_id') ||  localStorage.getItem('tahun_akademik_id'),
        kegiatan_id: url.get('kegiatan_id') || localStorage.getItem('kegiatan_id'),
        kampus_id: url.get('kampus_id') ||  localStorage.getItem('kampus_id'),
        kelompok_id: url.get('kelompok_id') ||  localStorage.getItem('kelompok_id'),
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
        router.get(window.location.pathname, filters, {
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
                label: `${kampus.kode} - ${kampus.nama}`,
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

    const onHandlePrint = async (sertifikat: Presensi) => {
        const data = {
            certificate_number: sertifikat.nomor_sertifikat,
            student_name: sertifikat?.nama,
            student_id: sertifikat?.peserta_id.toString(),
            activity_title: sertifikat?.sebagai,
            role: sertifikat?.sebagai,
            date: sertifikat?.kegiatan?.tanggal,
            template_file: 'default_template.pdf',
            academic_year: sertifikat?.kegiatan?.tahun_akademik?.tahun,
            path: 'app/public/' + sertifikat?.kegiatan?.file_2,
        };

        const response = await fetch('/certificate/preview', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') ?? '',
            },
            body: JSON.stringify(data),
        });

        if (response.ok) {
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            window.open(url, '_blank');
            window.URL.revokeObjectURL(url);
        } else {
            console.error('Failed to preview certificate');
        }
    };

    return (
        <div className="bg-background">
            <Head title="Prodi Presensi" />
            <div className="w-full">
                <Header title="Prodi Presensi" subtitle="Gunakan filter untuk menampilkan data sertifikat" />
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
                                searchPlaceholder={`Cari ${filter.label.toLowerCase()}...`}
                                emptyMessage={` ${filter.label.toLowerCase()} Tidak ditemukan`}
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
                        placeholder="Cari sertifikat..."
                    />
                    <TableCard className="mt-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-8">#</TableHead>
                                    <TableHead>Dosen/Mahasiswa dikelompok Ini</TableHead>
                                    <TableHead>Blank</TableHead>
                                    <TableHead>Background</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {presensi.data.length > 0 ? (
                                    presensi.data.map((sertifikat, idx) => (
                                        <Fragment key={sertifikat.id}>
                                            <TableRow className="cursor-pointer hover:bg-muted/50">
                                                <TableCell className="text-center">{idx + 1}</TableCell>
                                                <TableCell>{sertifikat.nama}</TableCell>
                                                <TableCell className="font-medium">{sertifikat.nama}</TableCell>
                                                <TableCell className="flex items-center justify-center">
                                                    <Button variant="outline" onClick={() => onHandlePrint(sertifikat)}>
                                                        <Printer size={16} />
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        </Fragment>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={4} className="text-center">
                                            Tidak ada data sertifikat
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
