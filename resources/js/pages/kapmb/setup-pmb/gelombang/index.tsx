import { ActionButton } from '@/components/action-button';
import { Header } from '@/components/header';
import { ModalDelete } from '@/components/modal-delete';
import PagePagination from '@/components/page-pagination';
import DynamicDropdown, { MenuNode } from '@/components/shared/dynamic-dropdown';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableEmpty, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import api from '@/lib/clients/api';
import { PageProps } from '@/types';
import { GelombangPmbDto } from '@/types/kapmb/gelombang';
import { formatDateIndonesian, mapPaginationData, usePermissionsMap } from '@/utils';
import { Head, router, usePage } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import SetupPmbTabs from '../tabs';

interface GelombangProps extends PageProps {
    title: string;
    description: string;
    gelombang: {
        data: GelombangPmbDto[];
        current_page: number;
        per_page: number;
        total: number;
        last_page: number;
    };
    currentPage: number;
    perPage: number;
}

const menuCetakLaporan: MenuNode[] = [
    {
        type: 'group',
        items: [
            {
                type: 'item',
                label: 'Copy',
                onSelect: async () => {
                    try {
                        const response = await api.get(route('kapmb.setup-pmb.gelombang.copy'));
                        await navigator.clipboard.writeText(JSON.stringify(response.data));

                        toast.success('Data gelombang PMB berhasil disalin ke clipboard');
                    } catch (error) {
                        toast.error('Gagal copy data ke clipboard');
                        console.error('Error copying data to clipboard:', error);
                    }
                },
            },
            {
                type: 'item',
                label: 'CSV',
                onSelect: () => window.open(route('kapmb.setup-pmb.gelombang.csv'), '_blank'),
            },
            {
                type: 'item',
                label: 'Print',
                onSelect: () => window.open(route('kapmb.setup-pmb.gelombang.print'), '_blank'),
            },
            {
                type: 'item',
                label: 'PDF',
                onSelect: () => window.open(route('kapmb.setup-pmb.gelombang.pdf'), '_blank'),
            },
            {
                type: 'item',
                label: 'Excel',
                onSelect: () => window.open(route('kapmb.setup-pmb.gelombang.export'), '_blank'),
            },
        ],
    },
];

const Index = () => {
    const { gelombang, perPage, currentPage } = usePage<GelombangProps>().props;
    const [isDelete, setIsDelete] = useState(false);
    const [edit, setEdit] = useState<GelombangPmbDto>({} as GelombangPmbDto);

    const paginationData = mapPaginationData(gelombang);

    const permissions = usePermissionsMap([
        'kapmb.setup-pmb.gelombang.create',
        'kapmb.setup-pmb.gelombang.edit',
        'kapmb.setup-pmb.gelombang.delete',
        'kapmb.setup-pmb.gelombang.view',
    ]);

    const handleDelete = (row: GelombangPmbDto) => {
        setIsDelete(true);
        setEdit(row);
        document.body.style.pointerEvents = '';
    };

    return (
        <div className="bg-background">
            <Head title="Setup Gelombang" />
            <div className="w-full">
                <Header title="Setup Gelombang" subtitle="Manage the admission waves for new students">
                    {permissions['kapmb.setup-pmb.gelombang.create'] && (
                        <Button variant="primary" className="mb-4" onClick={() => router.get(route('kapmb.setup-pmb.gelombang.create'))}>
                            <Plus size={16} />
                            Tambah Gelombang PMB
                        </Button>
                    )}
                </Header>
                <div className="p-4">
                    <SetupPmbTabs />
                </div>

                <Card className="m-4" id="print">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Gelombang PMB</CardTitle>
                            <div>
                                <DynamicDropdown items={menuCetakLaporan} size="sm" triggerLabel="Cetak Laporan" align="end" />
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <TableFilter
                            withFilterPage={true}
                            currentPage={currentPage}
                            perPage={perPage}
                            url={route('kapmb.setup-pmb.gelombang.index')}
                            placeholder="Cari Gelombang PMB..."
                        />
                        <TableCard className="mt-6">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Gelombang</TableHead>
                                        <TableHead>Nama</TableHead>
                                        <TableHead>Periode</TableHead>
                                        <TableHead>Ujian</TableHead>
                                        <TableHead>Bayar</TableHead>
                                        <TableHead>Aksi</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {gelombang.data.length === 0 ? (
                                        <TableEmpty colSpan={6} message="Tidak ada data gelombang PMB yang ditemukan." />
                                    ) : (
                                        gelombang.data.map((item) => (
                                            <TableRow key={item.id}>
                                                <TableCell>{item.kode}</TableCell>
                                                <TableCell>{item.nama}</TableCell>
                                                <TableCell>
                                                    {formatDateIndonesian(item.tgl_pmb_from)} - {formatDateIndonesian(item.tgl_pmb_to)}
                                                </TableCell>
                                                <TableCell>{formatDateIndonesian(item.tgl_krs)}</TableCell>
                                                <TableCell>{formatDateIndonesian(item.tgl_bimbingan_akademik)}</TableCell>
                                                <TableCell>
                                                    {(permissions['kapmb.setup-pmb.gelombang.edit'] ||
                                                        permissions['kapmb.setup-pmb.gelombang.delete']) && (
                                                        <ActionButton
                                                            permissionPrefix="kapmb.setup-pmb.gelombang"
                                                            actionEditHref={route('kapmb.setup-pmb.gelombang.edit', item.id)}
                                                            actionDelete={() => handleDelete(item)}
                                                        />
                                                    )}
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    )}
                                </TableBody>
                            </Table>
                        </TableCard>
                        <PagePagination data={paginationData} />
                    </CardContent>
                </Card>
            </div>
            <ModalDelete open={isDelete} onOpenChange={setIsDelete} url={route('kapmb.setup-pmb.gelombang.destroy', edit.id || 0)} />
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
