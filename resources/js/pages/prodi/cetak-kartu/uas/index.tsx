'use client';

import { Header } from '@/components/header';
import DynamicDropdown, { MenuNode } from '@/components/shared/dynamic-dropdown';
import { FieldConfig, InputGenerator } from '@/components/shared/input-generator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useInitials } from '@/hooks/use-initials';
import AppLayout from '@/layouts/app-layout';
import api from '@/lib/clients/api';
import { urlParams } from '@/utils/url-params';
import { Head, router } from '@inertiajs/react';
import { Printer, RefreshCcw, Venus } from 'lucide-react';
import React from 'react';
import { toast } from 'sonner';
import { FilterKtm } from '../../beasiswa';
import SetupTabs from '../tabs';
import { CetakKartuProps, daftar10Tahun } from '../uts';

const menuCetakLaporan: MenuNode[] = [
    {
        type: 'group',
        items: [
            {
                type: 'item',
                label: 'Copy',
                onSelect: async () => {
                    try {
                        const response = await api.get(route('prodi.cetak-kartu.copy'));
                        await navigator.clipboard.writeText(JSON.stringify(response.data));

                        toast.success('Cetak Kartu UTS berhasil disalin');
                    } catch (error) {
                        toast.error('Gagal copy data');
                        console.error('Error copying data to clipboard:', error);
                    }
                },
            },
            {
                type: 'item',
                label: 'CSV',
                onSelect: () => window.open(route('prodi.cetak-kartu.csv'), '_blank'),
            },
            {
                type: 'item',
                label: 'Print',
                onSelect: () => window.open(route('prodi.cetak-kartu.print'), '_blank'),
            },
            {
                type: 'item',
                label: 'PDF',
                onSelect: () => window.open(route('prodi.cetak-kartu.pdf'), '_blank'),
            },
            {
                type: 'item',
                label: 'Excel',
                onSelect: () => window.open(route('prodi.cetak-kartu.export'), '_blank'),
            },
        ],
    },
];

const Index = ({ cards, currentPage, perPage }: CetakKartuProps) => {
    const getInitials = useInitials();

    // Handler untuk onChange langsung berdasarkan field name
    const handleFieldChange = (fieldName: string, value: string) => {
        const params = new URLSearchParams(window.location.search);

        if (value && value !== '') {
            params.set(fieldName, value);
        } else {
            params.delete(fieldName);
        }

        router.get(window.location.pathname, Object.fromEntries(params.entries()), {
            preserveState: true,
            replace: true,
        });
    };

    const filter: FieldConfig[] = [
        {
            name: 'angkatan',
            label: 'Tahun Angkatan',
            placeholder: 'Pilih tahun angkatan',
            defaultValue: urlParams.get('angkatan') ?? '',
            type: 'combobox',
            options: daftar10Tahun.map((tahun) => ({
                value: tahun.toString(),
                label: tahun.toString(),
            })),
            searchKey: 'angkatan',
            // onChange: (value: string) => handleFieldChange('angkatan', value),
        },
        {
            name: 'tahun_id',
            label: 'Tahun Akademik',
            placeholder: 'Pilih tahun akademik',
            defaultValue: urlParams.get('tahun_id') ?? '',
            type: 'combobox',
            endpoint: route('filter.filter-tahun').toString(),
            searchKey: 'q',
            delay: 300,
            dependsOn: 'angkatan',
            dependsKey: 'angkatan',
        },
        {
            name: 'program_id',
            label: 'Program',
            placeholder: 'Pilih program',
            defaultValue: urlParams.get('program_id') ?? '',
            type: 'combobox',
            endpoint: route('filter.program').toString(),
            searchKey: 'q',
            delay: 300,
        },
        {
            name: 'prodi_id',
            label: 'Prodi',
            placeholder: 'Pilih prodi',
            defaultValue: urlParams.get('prodi_id') ?? '',
            type: 'combobox',
            endpoint: route('filter.prodi').toString(),
            searchKey: 'q',
            delay: 300,
        },
    ];

    const onHandleFilter = (formData: FilterKtm) => {
        const params = new URLSearchParams();

        filter.forEach((field) => {
            const value = formData[field.name as keyof typeof formData];
            if (value && value !== '') {
                params.set(field.name, value);
            }
        });

        router.get(window.location.pathname, Object.fromEntries(params.entries()), {
            preserveState: true,
            replace: true,
        });
    };

    return (
        <div className="bg-background">
            <Head title="Cetak Kartu UAS" />
            <div className="w-full">
                <Header title="Cetak Kartu UAS" subtitle="Gunakan untuk mencetak kartu ujian akhir semester" />
            </div>

            <div className="px-4">
                <SetupTabs />
            </div>

            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Filter Akademik</CardTitle>
                </CardHeader>
                <CardContent>
                    <InputGenerator
                        fields={filter}
                        columns={2}
                        onSubmit={onHandleFilter}
                        footer={
                            <Button variant="primary" type="submit">
                                Tampilkan
                            </Button>
                        }
                    />
                </CardContent>
            </Card>

            <Card className="m-6">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle>Daftar Mahasiswa</CardTitle>
                        <div>
                            <DynamicDropdown items={menuCetakLaporan} size="sm" triggerLabel="Cetak Laporan" align="end" />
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
                                    <TableHead>NPM</TableHead>
                                    <TableHead>Nama</TableHead>
                                    <TableHead>Program Studi</TableHead>
                                    <TableHead>Cetak Kartu</TableHead>
                                    <TableHead>Reset Cetak Kartu</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {cards?.data.length > 0 ? (
                                    cards?.data?.map((item, idx) => (
                                        <TableRow key={`ktm-${idx}`}>
                                            <TableCell>{(currentPage - 1) * perPage + idx + 1}</TableCell>
                                            <TableCell>{item?.nim}</TableCell>
                                            <TableCell className="font-medium">
                                                <div className="flex items-start gap-2">
                                                    <Avatar>
                                                        <AvatarImage src={item?.mahasiswa?.foto} alt={item?.mahasiswa?.user?.name} />
                                                        <AvatarFallback>{getInitials(item?.mahasiswa?.user?.name ?? '-')}</AvatarFallback>
                                                    </Avatar>
                                                    <h4>{item?.mahasiswa?.user?.name}</h4>
                                                    <Button variant="outline" size="icon">
                                                        <Venus size={16} />
                                                    </Button>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                {item?.mahasiswa?.prodi?.nama_prodi}-{item?.mahasiswa?.prodi?.kode_prodi}
                                            </TableCell>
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
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={6} className="text-center">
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
