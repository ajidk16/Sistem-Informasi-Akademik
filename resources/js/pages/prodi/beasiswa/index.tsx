'use client';

import { Header } from '@/components/header';
import DynamicDropdown, { MenuNode } from '@/components/shared/dynamic-dropdown';
import { FieldConfig, InputGenerator } from '@/components/shared/input-generator';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import api from '@/lib/clients/api';
import { useModalStore } from '@/pages/prodi/beasiswa/store';
import { Mahasiswa } from '@/types/mahasiswa/mahasiswa';
import { Head, router, usePage } from '@inertiajs/react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import React, { Fragment, useState } from 'react';
import { toast } from 'sonner';
import Modal from './modal';

export interface FilterKtm {
    kampus_id: string;
    prodi_id: string;
    tahun_akademik_id: string;
    fakultas_id: string;
    status_mahasiswa_id: string;
    mahasiswa_id: string;
}

type BeasiswaProps = {
    mahasiswa: {
        data: Mahasiswa[];
    };
};

const detailMahasiswa = (item: Mahasiswa) => {
    console.log('Detail Mahasiswa:', item);

    return [
        { label: 'Akreditasi Prodi', value: item?.prodi?.akreditasi ?? '-' },
        { label: 'Akreditasi PT', value: '-' },
        { label: 'Tahun Masuk', value: '-' },
        { label: 'Handphone', value: '-' },
        { label: 'Alamat Rumah', value: item?.biodata?.alamat ?? '-' },
        { label: 'Nama Ayah', value: '-' },
        { label: 'Nama Ibu', value: '-' },
        { label: 'KK', value: '-' },
        { label: 'No KTP', value: item.biodata?.nik ?? '-' },
        { label: 'No UKT', value: '-' },
        { label: 'No DISDIK', value: '-' },
        { label: 'No Rekening', value: '-' },
        { label: 'Berkas', value: '-' },
    ];
};

const menuCetakLaporan: MenuNode[] = [
    {
        type: 'group',
        items: [
            {
                type: 'item',
                label: 'Copy',
                onSelect: async () => {
                    try {
                        const response = await api.get(route('prodi.beasiswa.copy'));
                        await navigator.clipboard.writeText(JSON.stringify(response.data));

                        toast.success('Beasiswa Mahasiswa berhasil disalin');
                    } catch (error) {
                        toast.error('Gagal copy data ke clipboard');
                        console.error('Error copying data to clipboard:', error);
                    }
                },
            },
            {
                type: 'item',
                label: 'CSV',
                onSelect: () => window.open(route('prodi.beasiswa.csv'), '_blank'),
            },
            {
                type: 'item',
                label: 'Print',
                onSelect: () => window.open(route('prodi.beasiswa.print'), '_blank'),
            },
            {
                type: 'item',
                label: 'PDF',
                onSelect: () => window.open(route('prodi.beasiswa.pdf'), '_blank'),
            },
            {
                type: 'item',
                label: 'Excel',
                onSelect: () => window.open(route('prodi.beasiswa.excel'), '_blank'),
            },
        ],
    },
];

const url = new URLSearchParams(window.location.search);

const filter: FieldConfig[] = [
    {
        name: 'mahasiswa_id',
        label: 'NPM / Nama Mahasiswa',
        placeholder: 'Pilih mahasiswa',
        defaultValue: url.get('mahasiswa_id') || localStorage.getItem('mahasiswa_id'),
        type: 'combobox',
        endpoint: route('filter.mahasiswa').toString(),
        searchKey: 'q',
        delay: 300,
    },
    {
        name: 'prodi_id',
        label: 'Program Studi',
        placeholder: 'Pilih Program Studi',
        defaultValue: url.get('prodi_id') || localStorage.getItem('prodi_id'),
        type: 'combobox',
        endpoint: route('filter.prodi').toString(),
        searchKey: 'q',
        delay: 300,
    },
    {
        name: 'status_mhs_id',
        label: 'Status Mahasiswa',
        placeholder: 'Pilih Status Mahasiswa',
        defaultValue: url.get('status_mhs_id') || localStorage.getItem('status_mhs_id'),
        type: 'combobox',
        endpoint: route('filter.status-mahasiswa').toString(),
        searchKey: 'q',
        delay: 300,
    },
    {
        name: 'kampus_id',
        label: 'Kampus',
        placeholder: 'Pilih Kampus',
        defaultValue: url.get('kampus_id') || localStorage.getItem('kampus_id'),
        type: 'combobox',
        endpoint: route('filter.kampus').toString(),
        searchKey: 'q',
        delay: 300,
    },
    {
        name: 'tahun_id',
        label: 'Tahun Angkatan',
        placeholder: 'Pilih Tahun Angkatan',
        defaultValue: url.get('tahun_id') || localStorage.getItem('tahun_id'),
        type: 'combobox',
        endpoint: route('filter.tahun').toString(),
        searchKey: 'q',
        delay: 300,
    },
    {
        name: 'biaya_id',
        label: 'Pembiayaan',
        placeholder: 'Pilih Pembiayaan',
        defaultValue: url.get('biaya_id') || localStorage.getItem('biaya_id'),
        type: 'combobox',
        endpoint: route('filter.biaya-studi').toString(),
        searchKey: 'q',
        delay: 300,
    },
];

const Index = () => {
    const { openModal } = useModalStore();
    const { mahasiswa } = usePage<BeasiswaProps>().props;

    const [openRowId, setOpenRowId] = useState<string | null>(null);
    const handleToggleRow = (rowId: string) => {
        setOpenRowId(openRowId === rowId ? null : rowId);
    };

    const handleAjukan = (item: Mahasiswa) => {
        openModal('ajukan', item);
    };

    const totalColumns = 11;

    const onHandleFilter = (formData: FilterKtm) => {
        // Create URLSearchParams from the form data
        const params = new URLSearchParams();

        // Iterate through filter fields and add non-empty values to params
        filter.forEach((field) => {
            const value = formData[field.name as keyof typeof formData];
            if (value && value !== '') {
                params.set(field.name, value);
            }
        });

        // Navigate with the new query parameters
        router.get(window.location.pathname, Object.fromEntries(params.entries()), {
            preserveState: true,
            replace: true,
        });
    };

    return (
        <div className="bg-background">
            <Head title="Beasiswa Mahasiswa" />
            <div className="w-full">
                <Header title="Beasiswa Mahasiswa" subtitle="Gunakan filter untuk menampilkan data mahasiswa" />
            </div>

            <Card className="m-6">
                <CardContent>
                    <InputGenerator
                        fields={filter}
                        columns={2}
                        onSubmit={onHandleFilter}
                        footer={
                            <Button variant="outline" type="submit">
                                Tampilkan
                            </Button>
                        }
                    />
                </CardContent>
            </Card>

            <Card className="m-6">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle>Gelombang PMB</CardTitle>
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
                        url={route('prodi.beasiswa.index')}
                        placeholder="Cari mahasiswa..."
                    />
                    <TableCard className="mt-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-8">#</TableHead>
                                    <TableHead>Pembiayaan</TableHead>
                                    <TableHead>NIK</TableHead>
                                    <TableHead>NIM</TableHead>
                                    <TableHead>Nama Lengkap</TableHead>
                                    <TableHead>TTL</TableHead>
                                    <TableHead>NISN</TableHead>
                                    <TableHead>NPSN</TableHead>
                                    <TableHead>Program Studi</TableHead>
                                    <TableHead>Opsi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {mahasiswa?.data?.length > 0 ? (
                                    mahasiswa?.data?.map((item, index) => (
                                        <Fragment key={item.id}>
                                            <TableRow key={item.id} className="cursor-pointer hover:bg-muted/50">
                                                <TableCell className="w-8">
                                                    <div>
                                                        {index + 1}
                                                        <span>
                                                            <Button
                                                                size="icon"
                                                                variant="destructive"
                                                                className="ml-2 p-0"
                                                                onClick={() => handleToggleRow(item.id)}
                                                            >
                                                                {openRowId === item.id ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
                                                            </Button>
                                                        </span>
                                                    </div>
                                                </TableCell>
                                                <TableCell>{item?.biaya_studi?.nama ?? '-'}</TableCell>
                                                <TableCell>{item?.biodata?.nik ?? '-'}</TableCell>
                                                <TableCell>{item?.nim ?? '-'}</TableCell>
                                                <TableCell>{item?.biodata?.nama ?? '-'}</TableCell>
                                                <TableCell>
                                                    {item?.biodata?.tempat_lahir ?? '-'}, {item?.biodata?.tanggal_lahir ?? '-'}
                                                </TableCell>
                                                <TableCell>{item?.nisn ?? '-'}</TableCell>
                                                <TableCell>{item?.nps ?? '-'}</TableCell>
                                                <TableCell>{item?.prodi?.nama_prodi ?? '-'}</TableCell>
                                                <TableCell>
                                                    <div className="flex flex-col items-center gap-1 text-sm">
                                                        <Badge variant="yellow">S-PI-A</Badge>
                                                        <Badge variant="destructive">Jml Berkas:8</Badge>
                                                        <Button onClick={() => handleAjukan(item)} size="sm">
                                                            Ajukan
                                                        </Button>
                                                    </div>
                                                </TableCell>
                                            </TableRow>

                                            {openRowId === item.id && (
                                                <TableRow className="bg-muted hover:bg-muted">
                                                    <TableCell colSpan={totalColumns} className="p-4">
                                                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                                            {detailMahasiswa(item).map((item) => (
                                                                <div key={item.label} className="mb-2 flex border-b border-gray-300 pb-2">
                                                                    <span className="w-40 font-bold">{item.label}</span>
                                                                    <span className="font-medium">{item.value}</span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </TableCell>
                                                </TableRow>
                                            )}
                                        </Fragment>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={totalColumns} className="p-4 text-center">
                                            No Data Available
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableCard>
                </CardContent>
            </Card>
            <Modal />
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
