'use client';

import { Header } from '@/components/header';

import { SelectOption } from '@/components/shared/filter-select-input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import React, { Fragment, useState } from 'react';
import { FieldConfig, InputGenerator } from '@/components/shared/input-generator';
import { FilterKtm } from '@/pages/prodi/beasiswa';

interface MahasiswaData {
    id: string;
    pmb: string;
    nama: string;
    asalSekolah: string;
    formulir: string;
    program: string;
    status: 'Lulus' | 'Tidak Lulus' | 'Diproses';
    pilihan: string;
    prestasi: number;
    nilaiUjian: number;
    nilaiSekolah: number;
    detail: {
        email: string;
        telepon: string;
        alamat: string;
        catatanVerifikator: string;
    };
}

const dummyMahasiswaData: MahasiswaData[] = [
    {
        id: 'mhs-001',
        pmb: '2024/G1',
        nama: 'Aulia Rahman',
        asalSekolah: 'SMA Negeri 3 Bandung',
        formulir: 'Reguler',
        program: 'S1',
        status: 'Diproses',
        pilihan: 'Teknik Informatika',
        prestasi: 88,
        nilaiUjian: 92,
        nilaiSekolah: 85,
        detail: {
            email: 'aulia.r@example.com',
            telepon: '081234567890',
            alamat: 'Jl. Cihampelas No. 12, Bandung',
            catatanVerifikator: 'Berkas lengkap, menunggu hasil ujian.',
        },
    },
    {
        id: 'mhs-002',
        pmb: '2024/G1',
        nama: 'Budi Hartono',
        asalSekolah: 'SMK Telkom Jakarta',
        formulir: 'Beasiswa',
        program: 'D3',
        status: 'Lulus',
        pilihan: 'Manajemen Informatika',
        prestasi: 95,
        nilaiUjian: 89,
        nilaiSekolah: 91,
        detail: {
            email: 'budi.h@example.com',
            telepon: '082345678901',
            alamat: 'Jl. Sudirman Kav. 5, Jakarta Selatan',
            catatanVerifikator: 'Memenuhi syarat beasiswa prestasi nasional.',
        },
    },
    {
        id: 'mhs-003',
        pmb: '2024/G2',
        nama: 'Citra Lestari',
        asalSekolah: 'SMA Negeri 1 Yogyakarta',
        formulir: 'Reguler',
        program: 'S1',
        status: 'Tidak Lulus',
        pilihan: 'Desain Komunikasi Visual',
        prestasi: 80,
        nilaiUjian: 74,
        nilaiSekolah: 82,
        detail: {
            email: 'citra.l@example.com',
            telepon: '083456789012',
            alamat: 'Jl. Malioboro No. 34, Yogyakarta',
            catatanVerifikator: 'Nilai ujian tidak memenuhi passing grade.',
        },
    },
];





interface FiltersState {
    fakultas_id: string;
    status_mahasiswa_id: string;
    prodi_id: string;
    kampus_id: string;
    mahasiswa_id: string;
}

const url = new URLSearchParams(window.location.search);

const filter: FieldConfig[] = [
    {
        name: 'fakultas_id',
        label: 'Fakultas',
        placeholder: 'Pilih fakultas',
        defaultValue: url.get('fakultas_id') || localStorage.getItem('fakultas_id'),
        type: 'combobox',
        endpoint: route('filter.fakultas').toString(),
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
        name: 'mahasiswa_id',
        label: 'NPM / Nama Mahasiswa',
        placeholder: 'Pilih mahasiswa',
        defaultValue: url.get('mahasiswa_id') || localStorage.getItem('mahasiswa_id'),
        type: 'combobox',
        endpoint: route('filter.mahasiswa').toString(),
        searchKey: 'q',
        delay: 300,
    },


];



const Index = () => {


    const onHandleFilter = (formData: FiltersState) => {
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
            <Head title="Mahasiswa Pindahan" />
            <div className="w-full">
                <Header title="Mahasiswa Pindahan" subtitle="" />
            </div>

            <Card className="m-6">
                <CardHeader className="text-xl font-bold">Filter Mahasiswa</CardHeader>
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
                <CardHeader className="text-xl font-bold">Daftar Mahasiswa</CardHeader>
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
                                    <TableHead>Tahun Awal</TableHead>
                                    <TableHead>NPM</TableHead>
                                    <TableHead>Nama</TableHead>
                                    <TableHead>Prodi</TableHead>
                                    <TableHead>Kampus</TableHead>
                                    <TableHead>SKS Konversi</TableHead>
                                    <TableHead>SKS Reg</TableHead>
                                    <TableHead>Total SKS</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {dummyMahasiswaData.map((mahasiswa, idx) => (
                                    <Fragment key={mahasiswa.id}>
                                        <TableRow className="cursor-pointer hover:bg-muted/50">
                                            <TableCell className="text-center">{idx + 1}</TableCell>
                                            <TableCell>{mahasiswa.pmb}</TableCell>
                                            <TableCell className="font-medium">{mahasiswa.nama}</TableCell>
                                            <TableCell>{mahasiswa.asalSekolah}</TableCell>
                                            <TableCell>{mahasiswa.formulir}</TableCell>
                                            <TableCell>{mahasiswa.program}</TableCell>
                                            <TableCell>{mahasiswa.status}</TableCell>
                                            <TableCell>{mahasiswa.pilihan}</TableCell>
                                            <TableCell>{mahasiswa.prestasi}</TableCell>
                                            <TableCell>
                                                <Button
                                                    className="bg-yellow-500 text-white hover:bg-yellow-600"
                                                    onClick={() => router.get(`/dashboard/prodi/mahasiswa-pindahan/nilai-transfer/${mahasiswa.id}`)}
                                                >
                                                    Nilai Transfer
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    </Fragment>
                                ))}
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
