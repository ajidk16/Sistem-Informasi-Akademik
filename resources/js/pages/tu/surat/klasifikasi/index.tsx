import { Header } from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import React from 'react';
import SuratTabs from '..';

const Index = () => {
    return (
        <>
            <Head title="Klasifikasi Surat" />
            <Header title="Klasifikasi Surat" />
            <div className="m-4">
                <SuratTabs />
            </div>

            <Card className="mx-4">
                <CardHeader>
                    <CardTitle>Klasifikasi Surat</CardTitle>
                </CardHeader>
                <CardContent>
                    <TableCard>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Kode</TableHead>
                                    <TableHead>Kelompok</TableHead>
                                    <TableHead>Jenis</TableHead>
                                    <TableHead>Klasifikasi</TableHead>
                                    <TableHead>Opsi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <TableRow>
                                    <TableCell>1</TableCell>
                                    <TableCell>Kelompok 1</TableCell>
                                    <TableCell>Jenis 1</TableCell>
                                    <TableCell>Klasifikasi 1</TableCell>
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
