'use client';

import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableEmpty, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head, router, usePage } from '@inertiajs/react';
import { Edit, Plus } from 'lucide-react';
import React, { Fragment, useState } from 'react';
import WisudaTabs from '../tabs';
import { Wisuda, WisudaLink } from '@/types/baa/wisuda';
import PagePagination from '@/components/page-pagination';
import { mapPaginationData } from '@/utils/pagination-map';
interface wisudaProps {


    wisuda: {
          data: Wisuda[];
          links: WisudaLink[];
          current_page: number,
          per_page: number;
    };
    currentPage: number;
    perPage: number;
}

const Index = ({wisuda} : wisudaProps) => {


     const paginationData = mapPaginationData(wisuda);
    const handleDelete = (id: number | string) => {
        if (!confirm('Hapus setup wisuda ini?')) return;

        router.delete(route('baa.wisuda.setup-wisuda.destroy', id), {
            onSuccess: () => {},
        });
    };



    return (
        <div className="bg-background">
            <Head title="Setup Wisuda" />
            <div className="w-full">
                <Header title="Setup Wisuda" subtitle="Gunakan filter untuk menampilkan data mahasiswa">
                    <Button variant="outline" onClick={() => router.get(route('baa.wisuda.setup-wisuda.create'))}>
                        <Plus size={16} />
                        Tambah Setup Wisuda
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
                        url={route('baa.wisuda.setup-wisuda.index')}
                        placeholder="Cari Wisuda..."
                    />
                    <TableCard className="mt-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-8">#</TableHead>
                                    <TableHead>Tahun</TableHead>
                                    <TableHead>Keterangan</TableHead>
                                    <TableHead>Pendaftaran</TableHead>
                                    <TableHead>Tanggal Wisuda</TableHead>
                                    <TableHead>Jumlah Peserta</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {wisuda.data.length === 0 ? (
                                    <TableEmpty colSpan={7} message={"Tidak ada data"}/>
                                ) : (
                                wisuda.data.map((item,idx) => (
                                    <Fragment key={item.id}>
                                        <TableRow className="hover:bg-muted/50">
                                            <TableCell className="text-center">{(wisuda.current_page - 1) * (wisuda.per_page ?? 10) + idx + 1}</TableCell>
                                            <TableCell>{item.tahun_akademik_id }</TableCell>
                                            <TableCell className="font-medium">{item.nama}</TableCell>
                                            <TableCell>{item.tanggal_mulai ? new Date(item.tanggal_mulai).toLocaleDateString() : '-'}</TableCell>
                                            <TableCell>{item.tanggal_wisuda ? new Date(item.tanggal_wisuda).toLocaleDateString() : '-'}</TableCell>
                                            <TableCell>{item.jumlah ?? 0}</TableCell>
                                            <TableCell>
                                                <div className="mx-2 flex items-center gap-2">
                                                    <button onClick={() => router.get(route('baa.wisuda.setup-wisuda.edit', item.id))} className="text-muted-foreground">
                                                        <Edit size={16} />
                                                    </button>
                                                  
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    </Fragment>
                                ))
                                )}
                            </TableBody>
                        </Table>
                    </TableCard>
                   <PagePagination data={paginationData}/>
                </CardContent>
            </Card>
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
