import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import React, { Fragment } from 'react';
import SuratTabs from '..';
import Modal from './modal';
import { useModalStore } from './store';

const Index = () => {
    const { openModal } = useModalStore();

    return (
        <Fragment>
            <Head title="Kategori" />
            <Header title="Kategori">
                <Button onClick={() => openModal('create-kategori')}>
                    <Plus size={16} />
                    Tambah Kategori
                </Button>
            </Header>
            <div className="m-4">
                <SuratTabs />
            </div>

            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Kategori Tugas Akhir / Proyek Mandiri</CardTitle>
                </CardHeader>
                <CardContent>
                    <TableCard>
                        <Table className="p-4">
                            <TableHeader>
                                <TableRow>
                                    <TableHead>#</TableHead>
                                    <TableHead>Nama</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Opsi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <TableRow>
                                    <TableCell>1</TableCell>
                                    <TableCell>Nama 1</TableCell>
                                    <TableCell>Status 1</TableCell>
                                    <TableCell>Opsi 1</TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </TableCard>
                </CardContent>
            </Card>
            <Modal />
        </Fragment>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
