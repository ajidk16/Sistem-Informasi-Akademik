import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCard, TableCell, TableEmpty, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { PageProps } from '@/types/master-data';
import { PembayaranFormulir } from '@/types/pmb/pembayaran-formulir';
import { formatRupiah } from '@/utils';
import { Head, router, usePage } from '@inertiajs/react';
import { Eye } from 'lucide-react';
import React from 'react';

interface IndexProps extends PageProps {
    PembayaranFormulir: {
        data: PembayaranFormulir[];
        current_page: number;
        per_page: number;
    };
    currentPage: number;
    perPage: number;
}

const Index = () => {
    const { PembayaranFormulir, currentPage, perPage } = usePage<IndexProps>().props;

    const handleKonfirmasi = (item: PembayaranFormulir) => {
        router.get(route('pmb.pembayaran-formulir.edit', { id: item.id }));
    };

    return (
        <div className="min-h-screen bg-background">
            <Head title="Pembayaran Formulir" />
            <div className="w-full">
                <Header title="Pembayaran Formulir oke gas" subtitle="List formulir PMB yang tersedia"></Header>
                <div className="w-full px-6 py-2">
                    <TableFilter
                        placeholder="Cari formulir PMB..."
                        withFilterPage
                        currentPage={currentPage}
                        perPage={perPage}
                        url={route('pmb.pembayaran-formulir.index')}
                    />
                    <TableCard className="mt-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>No</TableHead>
                                    <TableHead>Formulir</TableHead>
                                    <TableHead>Pilihan</TableHead>
                                    <TableHead>Harga</TableHead>
                                    <TableHead>Terjual</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {PembayaranFormulir.data.length === 0 ? (
                                    <TableEmpty colSpan={6} message="Tidak ada data formulir PMB" />
                                ) : (
                                    PembayaranFormulir.data.map((item, idx) => (
                                        <TableRow key={item.id}>
                                            <TableCell>{idx + 1 + (currentPage - 1) * perPage}</TableCell>
                                            <TableCell>{item.nama}</TableCell>
                                            <TableCell>{item.jumlah_pilihan}</TableCell>
                                            <TableCell>{formatRupiah(item.harga)}</TableCell>
                                            <TableCell>{item.jumlah_terjual}</TableCell>
                                            <TableCell className="flex items-center justify-center">
                                                <Button
                                                    type="reset"
                                                    size="icon"
                                                    // className="bg-blue-700 hover:bg-blue-800 dark:bg-blue-400"
                                                    variant="outline"
                                                    onClick={() => handleKonfirmasi(item)}
                                                >
                                                    <Eye />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableCard>
                </div>
            </div>
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
