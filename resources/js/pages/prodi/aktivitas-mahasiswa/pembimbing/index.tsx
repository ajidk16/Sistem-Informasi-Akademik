'use client';

import { ActionButton } from '@/components/action-button';
import { Header } from '@/components/header';
import { ComboboxField } from '@/components/shared/combobox-field';
import { FilterSelectInput } from '@/components/shared/filter-select-input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { cn } from '@/lib/utils';
import { Head, useForm } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import React, { useState } from 'react';
import AktivitasTabs from '../tabs';

type FormData = {
    tahun_akademik: string;
    jenis_aktivitas: string;
    npm: string;
};

type Errors = Record<string, string>;

const Index = () => {
    const [open, setOpen] = useState(false);

    const onShowClick = () => {
        console.log('Filters applied:');
    };

    const {
        data,
        setData,
        errors: _errors,
    } = useForm<FormData>({
        tahun_akademik: '',
        jenis_aktivitas: '',
        npm: '',
    });

    const error: Errors = _errors;

    return (
        <div className="bg-background">
            <Head title="Pembimbing Mahasiswa" />
            <div className="w-full">
                <Header title="Pembimbing Mahasiswa" subtitle="Kelola Pembimbing Mahasiswa di kampus">
                    <Button variant="primary" onClick={() => setOpen(true)}>
                        <Plus size={16} /> Tambah Pembimbing Mahasiswa
                    </Button>
                </Header>
            </div>

            <div className="m-4">
                <AktivitasTabs />
            </div>

            <Card className="m-4">
                <CardHeader>
                    <CardTitle>{!open ? 'Filter Pembimbing Mahasiswa' : 'Tambah Pembimbing Mahasiswa'}</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                        <FilterSelectInput
                            label="Tahun Akademik"
                            placeholder="Pilih Tahun Akademik"
                            options={[]}
                            value={data.tahun_akademik}
                            onChange={(value) => setData('tahun_akademik', value)}
                            error={error.tahun_akademik}
                        />
                        {open && (
                            <>
                                <FilterSelectInput
                                    label="Jenis Pembimbing"
                                    placeholder="Pilih Jenis Pembimbing"
                                    options={[
                                        { value: 'seminar', label: 'Seminar' },
                                        { value: 'workshop', label: 'Workshop' },
                                        { value: 'penelitian', label: 'Penelitian' },
                                    ]}
                                    value={data.jenis_aktivitas}
                                    onChange={(value) => setData('jenis_aktivitas', value)}
                                />
                                <div className="col-span-1 md:col-span-2">
                                    <ComboboxField
                                        label="Nama Mahasiswa / NPM"
                                        name="npm"
                                        placeholder="Masukkan nama pembimbing atau NPM"
                                        value={data.npm}
                                        onChange={(value) => setData('npm', value)}
                                        error={error.npm}
                                        options={[
                                            { value: '1234567890', label: 'John Doe (1234567890)' },
                                            { value: '0987654321', label: 'Jane Smith (0987654321)' },
                                            { value: '1122334455', label: 'Alice Johnson (1122334455)' },
                                        ]}
                                    />
                                </div>
                            </>
                        )}
                    </div>

                    <div className="flex justify-start gap-2">
                        {open ? (
                            <>
                                <Button variant="outline" onClick={onShowClick}>
                                    Simpan
                                </Button>
                                <Button variant="secondary" onClick={() => setOpen(false)}>
                                    Batal
                                </Button>
                            </>
                        ) : (
                            <Button variant="outline" onClick={onShowClick}>
                                Tampilkan
                            </Button>
                        )}
                    </div>
                </CardContent>
            </Card>

            <Card className={cn('m-4', open ? 'hidden' : '')}>
                <CardHeader>
                    <CardTitle>Daftar Pembimbing Mahasiswa</CardTitle>
                    <p className="text-sm text-muted-foreground">Berikut adalah daftar aktivitas mahasiswa yang telah terdaftar.</p>
                </CardHeader>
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
                                    <TableHead>Pembimbing ID</TableHead>
                                    <TableHead>Nama</TableHead>
                                    <TableHead>Jenis Pembimbing</TableHead>
                                    <TableHead>Judul Pembimbing</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <TableRow>
                                    <TableCell className="text-center">1</TableCell>
                                    <TableCell>123456</TableCell>
                                    <TableCell>John Doe</TableCell>
                                    <TableCell>Internal</TableCell>
                                    <TableCell>Judul Pembimbing 1</TableCell>
                                    <TableCell>
                                        <div className="flex items-center justify-center">
                                            <ActionButton
                                                permissionPrefix="kapmb.setup-pmb.formulir-pmb"
                                                isModal={true}
                                                // actionEdit={() => handleUpdate(mahasiswa)}
                                                // actionDelete={() => handleDelete(mahasiswa)}
                                            />
                                        </div>
                                    </TableCell>
                                </TableRow>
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
