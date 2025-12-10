'use client';

import { Header } from '@/components/header';
import { Field } from '@/components/shared/field';
import { ToggleField } from '@/components/shared/toggle-field';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head, useForm } from '@inertiajs/react';
import { Edit, Plus } from 'lucide-react';
import React, { Fragment, useState } from 'react';
import WisudaTabs from '../tabs';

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

const Index = () => {
    const [open, setOpen] = useState(false);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        kode: '',
        nama: '',
        status: false as boolean,
    });

    const handleClose = () => {
        setOpen(false);
        reset();
    };
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form submitted', data);

        if (data.kode) {
            put(route('baa.wisuda.setup-prasyarat.update', data.kode), {
                onSuccess: () => handleClose(),
            });
        } else {
            post(route('baa.wisuda.setup-prasyarat.store'), {
                onSuccess: () => handleClose(),
            });
        }
    };

    return (
        <div className="bg-background">
            <Head title="Setup Prasyarat" />
            <div className="w-full">
                <Header title="Setup Prasyarat" subtitle="Gunakan filter untuk menampilkan data mahasiswa">
                    <Button variant="outline" onClick={() => setOpen(true)}>
                        <Plus size={16} />
                        Tambah Setup Prasyarat
                    </Button>
                </Header>
            </div>

            <div className="p-6">
                <WisudaTabs />
            </div>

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
                                    <TableHead>Kode</TableHead>
                                    <TableHead>Prasyarat</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {dummyMahasiswaData.map((mahasiswa) => (
                                    <Fragment key={mahasiswa.id}>
                                        <TableRow className="cursor-pointer hover:bg-muted/50">
                                            <TableCell>{mahasiswa.pmb}</TableCell>
                                            <TableCell className="font-medium">{mahasiswa.nama}</TableCell>
                                            <TableCell>{mahasiswa.status}</TableCell>
                                            <TableCell>
                                                <div className="mx-2 flex items-center gap-2">
                                                    <Edit size={16} />
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    </Fragment>
                                ))}
                            </TableBody>
                        </Table>
                    </TableCard>
                </CardContent>
            </Card>
            <Dialog open={open} onOpenChange={handleClose}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>{data.kode ? 'Edit Presenter' : 'Tambah Presenter'}</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleSubmit}>
                        <div className="grid gap-4">
                            <Field
                                label="Kode"
                                name="kode"
                                type="text"
                                placeholder="Masukkan kode prasyarat"
                                value={data.kode}
                                setValue={(value) => setData('kode', value)}
                                error={errors.kode}
                            />
                            <Field
                                label="Nama Prasyarat"
                                name="nama"
                                type="text"
                                placeholder="Masukkan nama prasyarat"
                                value={data.nama}
                                setValue={(value) => setData('nama', value)}
                                error={errors.nama}
                            />
                            <ToggleField label="Aktif" name="status" checked={data.status} onChange={(value) => setData('status', value)} />
                        </div>
                        <DialogFooter>
                            <Button type="submit" disabled={processing}>
                                {data.kode ? 'Update' : 'Tambah'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
