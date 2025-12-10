import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import React from 'react';
import Edit from '..';

const Index = () => {
    return (
        <div>
            <Edit />

            <Card className="m-4">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle className="flex items-center gap-2 text-xl font-semibold text-gray-800">
                            Data arsip yang di upload Tambah Arsip
                        </CardTitle>
                        <Button>Tambah Arsip</Button>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6">
                    <TableFilter
                        withFilterPage={true}
                        currentPage={1}
                        perPage={10}
                        url={route('kapmb.setup-pmb.daftar-presenter.index')}
                        placeholder="Cari arsip..."
                    />
                    <TableCard>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Nama</TableHead>
                                    <TableHead>Keterangan</TableHead>
                                    <TableHead>Link</TableHead>
                                    <TableHead>Opsi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <TableRow>
                                    <TableCell>Contoh Nama</TableCell>
                                    <TableCell>Contoh Keterangan</TableCell>
                                    <TableCell>Contoh Link</TableCell>
                                    <TableCell>
                                        <Button variant="outline">Edit</Button>
                                        <Button variant="destructive">Hapus</Button>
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

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
