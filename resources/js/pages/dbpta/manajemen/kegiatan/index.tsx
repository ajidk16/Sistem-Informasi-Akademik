import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import React from 'react';
import DbptaTabs from '..';

const Index = () => {
    return (
        <>
            <Head title="Kegiatan" />
            <Header title="Kegiatan">
                <Button onClick={() => router.get(route('dbpta.manajemen.create'))} variant="primary">
                    <Plus size={16} />
                    Tambah Kegiatan
                </Button>
            </Header>
            <div className="m-4">
                <DbptaTabs />
            </div>

            <Card className="mx-4">
                <CardHeader>
                    <CardTitle>Setup Tugas Akhir / Proyek Mandiri</CardTitle>
                </CardHeader>
                <CardContent>
                    <TableFilter
                        withFilterPage={true}
                        currentPage={1}
                        perPage={10}
                        url={route('kapmb.setup-pmb.gelombang.index')}
                        placeholder="Cari Cetak Kartu uts..."
                    />
                    <TableCard className='mt-4'>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>#</TableHead>
                                    <TableHead>Kode</TableHead>
                                    <TableHead>Nama</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Opsi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <TableRow>
                                    <TableCell>1</TableCell>
                                    <TableCell>Kode 1</TableCell>
                                    <TableCell>Nama 1</TableCell>
                                    <TableCell>Status 1</TableCell>
                                    <TableCell>Opsi 1</TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </TableCard>
                </CardContent>
            </Card>
        </>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
