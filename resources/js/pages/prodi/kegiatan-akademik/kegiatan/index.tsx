'use client';

import { ActionButton } from '@/components/action-button';
import { Header } from '@/components/header';
import PagePagination from '@/components/page-pagination';

import { statusBadge } from '@/components/shared/status-badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { KegiatanResponse } from '@/types/prodi/kegiatan-akademik/kegiatan';
import { mapPaginationData, usePermissionsMap } from '@/utils';
import { Head, router } from '@inertiajs/react';
import { Plus, RefreshCcw } from 'lucide-react';
import React, { Fragment, useState } from 'react';
import KegiatanAkademikTabs from '../tabs';
import AddModal from './add-modal';
import { FieldConfig, InputGenerator } from '@/components/shared/input-generator';

interface FiltersState {
    tahun_akademik: string;
}



interface KegiatanProps {
    kegiatan: {
        data: KegiatanResponse[];
    };
    setup_tahun_akademik: TahunAkademik[];
    currentPage: number;
    perPage: number;
}

const url = new URLSearchParams(window.location.search);

const filter: FieldConfig[] = [


    {
        name: 'tahun_akademik',
        label: 'Tahun Akademik',
        placeholder: 'Pilih  Tahun Akademik',
        defaultValue: url.get('tahun_akademik') || localStorage.getItem('tahun_akademik'),
        type: 'combobox',
        endpoint: route('filter.tahun').toString(),
        searchKey: 'q',
        delay: 300,
    },

];

const Index = ({ kegiatan, currentPage, perPage }: KegiatanProps) => {
    const paginationData = mapPaginationData(kegiatan);

    const [open, setOpen] = useState(false);
    const [type, setType] = useState('');
    const [data, setData] = useState<KegiatanResponse>();

    const permission = usePermissionsMap([
        'prodi.kegiatan-akademik.kegiatan.create',
        'prodi.kegiatan-akademik.kegiatan.update',
        'prodi.kegiatan-akademik.kegiatan.delete',
    ]);



    const onHandleEdit = (data: KegiatanResponse) => {
        setOpen(true);
        setData(data);
        setType('edit');
        document.body.style.pointerEvents = '';
    };

    const handleClose = () => {
        setOpen(false);
        setData(undefined);
        setType('');
        document.body.style.pointerEvents = '';
    };

    const onHandleFilter = (formData:FiltersState) => {
        const params = new URLSearchParams();

        // Iterate through filter fields and add non-empty values to params
        filter.forEach((field) => {
            const value = formData[field.name as keyof typeof formData];
            if (value && value !== '') {
                params.set(field.name, value);
            }
        });
        router.get(window.location.pathname, Object.fromEntries(params.entries()), {
            preserveState: true,
            replace: true,
        });
    };




    return (
        <div className="bg-background">
            <Head title="Kegiatan Mahasiswa Kampus" />
            <div className="w-full">
                <Header title="Kegiatan Mahasiswa Kampus" subtitle="Gunakan filter untuk menampilkan data mahasiswa">
                    {permission['prodi.kegiatan-akademik.kegiatan.create'] && (
                        <Button variant="primary" className="ml-auto" onClick={() => setOpen(true)}>
                            <Plus size={16} /> Tambah Kegiatan
                        </Button>
                    )}
                </Header>
            </div>

            <div className="m-6">
                <KegiatanAkademikTabs />
            </div>

            <Card className="m-6">
                <CardContent>
                    <InputGenerator
                        fields={filter}
                        columns={2}
                        onSubmit={onHandleFilter}
                        footer={
                            <Button variant="outline" type="submit">
                                Tampilkan
                            </Button>
                        }
                    />
                </CardContent>
            </Card>

            <Card className="m-6">
                <CardContent className="-mt-4">
                    <TableFilter
                        withFilterPage={true}
                        currentPage={currentPage}
                        perPage={perPage}
                        url={route('prodi.kegiatan-akademik.kegiatan.index')}
                        placeholder="Cari kegiatan..."
                    />
                    <TableCard className="mt-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Token</TableHead>
                                    <TableHead>Singkatan</TableHead>
                                    <TableHead>Fakultas</TableHead>
                                    <TableHead>Nama</TableHead>
                                    <TableHead>Materi</TableHead>
                                    <TableHead>Keterangan</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {kegiatan?.data?.length > 0 ? (
                                    kegiatan.data.map((mahasiswa) => (
                                        <Fragment key={mahasiswa?.id}>
                                            <TableRow className="cursor-pointer hover:bg-muted/50">
                                                <TableCell>
                                                    <div className="flex items-center gap-2">
                                                        <RefreshCcw size={20} onClick={() => console.log('klik')} /> <span>{mahasiswa?.token}</span>
                                                    </div>
                                                </TableCell>
                                                <TableCell className="font-medium">{mahasiswa?.kode_kegiatan}</TableCell>
                                                <TableCell>{mahasiswa?.fakultas.nama_fakultas}</TableCell>
                                                <TableCell>{mahasiswa?.nama.slice(1, 50)}</TableCell>
                                                <TableCell>{mahasiswa?.materi.slice(1, 50)}</TableCell>
                                                <TableCell>{mahasiswa?.keterangan.slice(1, 50)}</TableCell>
                                                <TableCell>{statusBadge(mahasiswa?.status, 'Aktif', 'Tidak Aktif')}</TableCell>
                                                <TableCell className="text-center">
                                                    {permission['prodi.kegiatan-akademik.kegiatan.update'] && (
                                                        <ActionButton
                                                            permissionPrefix="prodi.kegiatan-akademik.kegiatan"
                                                            isModal={true}
                                                            actionEdit={() => onHandleEdit(mahasiswa)}
                                                            withDelete={false}
                                                        />
                                                    )}
                                                </TableCell>
                                            </TableRow>
                                        </Fragment>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={8} className="text-center">
                                            Tidak ada data kegiatan.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableCard>
                    <PagePagination data={paginationData} />
                </CardContent>
            </Card>
            <AddModal open={open} onOpenChange={handleClose} type={type} editing={data} />
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
