'use client';

import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head, usePage } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import React, { Fragment, useState } from 'react';

import { ActionButton } from '@/components/action-button';
import PagePagination from '@/components/page-pagination';
import { statusBadge } from '@/components/shared/status-badge';
import { PageProps } from '@/types';
import { mapPaginationData, usePermissionsMap } from '@/utils';
import KegiatanAkademikTabs from '../tabs';
import AddModal from './add-modal';

interface IndexProps extends PageProps {
    setup_aktivitas: {
        data: Array<{
            id: string;
            nama: string;
            kode: string;
            keterangan: string;
            non_akademik: boolean;
            mbkm: boolean;
            ta: boolean;
            status: boolean;
        }>;
    };
    currentPage: number;
    perPage: number;
}

const Index = () => {
    const { setup_aktivitas, currentPage, perPage } = usePage<IndexProps>().props;

    const paginationData = mapPaginationData(setup_aktivitas);

    const [open, setOpen] = useState(false);
    const [type, setType] = useState('');
    const [data, setData] = useState({
        id: '',
        nama: '',
        kode: '',
        keterangan: '',
        non_akademik: false,
        mbkm: false,
        ta: false,
        status: false,
    });

    const [openRowId, setOpenRowId] = useState<string | null>(null);

    const permission = usePermissionsMap([
        'prodi.kegiatan-akademik.jenis-aktivitas.create',
        'prodi.kegiatan-akademik.jenis-aktivitas.update',
        'prodi.kegiatan-akademik.jenis-aktivitas.delete',
    ]);

    const handleToggleRow = (rowId: string) => {
        setOpenRowId(openRowId === rowId ? null : rowId);
    };

    const onHandleEdit = (item: {
        id: string;
        nama: string;
        kode: string;
        keterangan: string;
        non_akademik: boolean;
        mbkm: boolean;
        ta: boolean;
        status: boolean;
    }) => {
        console.log('Edit clicked for ID:', item.id);

        setOpen(true);
        setType('edit');
        setData({
            id: item.id,
            nama: item.nama,
            kode: item.kode,
            keterangan: item.keterangan,
            non_akademik: item.non_akademik,
            mbkm: item.mbkm,
            ta: item.ta,
            status: item.status,
        });
        document.body.style.pointerEvents = '';
    };

    const handleClose = () => {
        setOpen(false);
        setData({
            id: '',
            nama: '',
            kode: '',
            keterangan: '',
            non_akademik: false,
            mbkm: false,
            ta: false,
            status: false,
        });
    };

    return (
        <div className="bg-background">
            <Head title="Jenis Aktivitas" />
            <div className="w-full">
                <Header title="Jenis Aktivitas" subtitle="Gunakan filter untuk menampilkan data mahasiswa">
                    {permission['prodi.kegiatan-akademik.jenis-aktivitas.create'] && (
                        <Button variant="default" size="sm" className="ml-auto" onClick={() => setOpen(true)}>
                            <Plus className="mr-2 h-4 w-4" />
                            Tambah
                        </Button>
                    )}
                </Header>
            </div>

            <div className="m-6">
                <KegiatanAkademikTabs />
            </div>

            <Card className="m-6">
                <CardContent className="-mt-4">
                    <TableFilter
                        withFilterPage={true}
                        currentPage={currentPage}
                        perPage={perPage}
                        url={route('prodi.kegiatan-akademik.jenis-aktivitas.index')}
                        placeholder="Cari mahasiswa..."
                    />
                    <TableCard className="mt-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Nama</TableHead>
                                    <TableHead>Kode</TableHead>
                                    <TableHead>Keterangan</TableHead>
                                    <TableHead>MBKM</TableHead>
                                    <TableHead>TA</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-center">Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {setup_aktivitas.data.length > 0 ? (
                                    setup_aktivitas.data.map((item) => (
                                        <Fragment key={item.id}>
                                            <TableRow className="cursor-pointer" onClick={() => handleToggleRow(item.id)}>
                                                <TableCell>{item.nama}</TableCell>
                                                <TableCell>{item.kode}</TableCell>
                                                <TableCell>{item.keterangan}</TableCell>
                                                <TableCell>{statusBadge(item.mbkm, 'Aktif', 'Tidak Aktif')}</TableCell>
                                                <TableCell>{statusBadge(item.ta, 'Aktif', 'Tidak Aktif')}</TableCell>
                                                <TableCell>{statusBadge(item.status, 'Aktif', 'Tidak Aktif')}</TableCell>
                                                <TableCell className="text-center">
                                                    {(permission['prodi.kegiatan-akademik.jenis-aktivitas.update'] ||
                                                        permission['prodi.kegiatan-akademik.jenis-aktivitas.delete']) && (
                                                        <ActionButton
                                                            permissionPrefix="prodi.kegiatan-akademik.jenis-aktivitas"
                                                            isModal={true}
                                                            actionEdit={() => onHandleEdit(item)}
                                                            withDelete={false}
                                                        />
                                                    )}
                                                </TableCell>
                                            </TableRow>
                                        </Fragment>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={7} className="text-center">
                                            Tidak ada data
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableCard>
                    <PagePagination data={paginationData} />
                </CardContent>
            </Card>
            <AddModal open={open} onOpenChange={handleClose} editing={data} type={type} />
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
