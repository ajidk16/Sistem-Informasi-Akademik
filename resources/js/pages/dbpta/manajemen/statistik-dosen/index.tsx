import { Header } from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import React from 'react';
import DbptaTabs from '..';

const Index = () => {
    return (
        <>
            <Head title="Statistik Dosen" />
            <Header title="Statistik Dosen">
                {/* <Button onClick={() => router.get(route('dbpta.manajemen.create'))} variant="primary">
                    <Plus size={16} />
                    Tambah Statistik Dosen
                </Button> */}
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
                    <TableCard className="mt-4">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead rowSpan={2}>
                                        <div>NIK</div>
                                        <div>NUPTK</div>
                                    </TableHead>
                                    <TableHead colSpan={8} className="text-center">
                                        Sebaran Jumlah Mahasiswa Berdasarkan Tugas
                                    </TableHead>
                                </TableRow>
                                <TableRow>
                                    <TableHead>Dosen</TableHead>
                                    <TableHead>Penelaah1</TableHead>
                                    <TableHead>Penelaah2</TableHead>
                                    <TableHead>Pembimbing1</TableHead>
                                    <TableHead>Pembimbing2</TableHead>
                                    <TableHead>Penguji1(Ketua)</TableHead>
                                    <TableHead>Penguji2</TableHead>
                                    <TableHead>Penguji3</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <TableRow>
                                    <TableCell>1234567890</TableCell>
                                    <TableCell>0987654321</TableCell>
                                    <TableCell>10</TableCell>
                                    <TableCell>5</TableCell>
                                    <TableCell>3</TableCell>
                                    <TableCell>2</TableCell>
                                    <TableCell>1</TableCell>
                                    <TableCell>0</TableCell>
                                    <TableCell>0</TableCell>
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
