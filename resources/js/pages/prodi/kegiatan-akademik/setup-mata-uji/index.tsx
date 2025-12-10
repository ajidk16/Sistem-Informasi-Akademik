'use client';

import { ActionButton } from '@/components/action-button';
import { Header } from '@/components/header';
import { FilterSelectInput, SelectOption } from '@/components/shared/filter-select-input';
import { statusBadge } from '@/components/shared/status-badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { Kampus } from '@/types/master-data/kampus';
import { KegiatanResponse } from '@/types/prodi/kegiatan-akademik/kegiatan';
import { SetupMataUji } from '@/types/prodi/kegiatan-akademik/setup-mata-uji';
import { usePermissionsMap } from '@/utils';
import { Head, router } from '@inertiajs/react';
import { ChevronDown, ChevronUp, Plus } from 'lucide-react';
import React, { Fragment, useState } from 'react';
import KegiatanAkademikTabs from '../tabs';
import AddModal from './add-modal';
import { FieldConfig, InputGenerator } from '@/components/shared/input-generator';

interface FiltersState {
    tahun_akademik: string;
    kampus_id: string;
    kegiatan_id: string;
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
    {
        name: 'kampus_id',
        label: 'Kampus',
        placeholder: 'Pilih Kampus',
        defaultValue: url.get('kampus_id') || localStorage.getItem('kampus_id'),
        type: 'combobox',
        endpoint: route('filter.kampus').toString(),
        searchKey: 'q',
        delay: 300,
    },
    {
        name: 'kegiatan_id',
        label: 'Kegiatan',
        placeholder: 'Pilih kegiatan',
        defaultValue: url.get('kegiatan_id') || localStorage.getItem('kegiatan_id'),
        type: 'combobox',
        endpoint: route('filter.kegiatan').toString(),
        searchKey: 'q',
        delay: 300,
    },

];

interface IndexProps {
    setup_mata_uji: {
        data: SetupMataUji[];
    };
    setup_tahun_akademik: TahunAkademik[];
    setup_kampus: Kampus[];
    filter_kegiatan: {
        data: KegiatanResponse[];
    };
}

const Index = ({ setup_mata_uji }: IndexProps) => {


    const [openRowId, setOpenRowId] = useState<string | null>(null);
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<SetupMataUji>();
    const [type, setType] = useState('');

    const handleToggleRow = (rowId: string) => {
        setOpenRowId(openRowId === rowId ? null : rowId);
    };

    const permission = usePermissionsMap([
        'prodi.kegiatan-akademik.setup-mata-uji.create',
        'prodi.kegiatan-akademik.setup-mata-uji.update',
        'prodi.kegiatan-akademik.setup-mata-uji.delete',
    ]);

    const handleFilterChange = (formData:FiltersState) => {


            // Update URL with query parameters
            const params = new URLSearchParams();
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





    const onHandleEdit = (mahasiswa: SetupMataUji) => {
        setOpen(true);
        setEditing(mahasiswa);
        setType('edit');
        document.body.style.pointerEvents = '';
    };

    const onHandleClose = () => {
        setOpen(false);
        setEditing(undefined);
        setType('');
        document.body.style.pointerEvents = '';
    };

    // const totalColumns = 11;

    // console.log(totalColumns);

    return (
        <div className="bg-background">
            <Head title="Setup Mata Uji" />
            <div className="w-full">
                <Header title="Setup Mata Uji" subtitle="Gunakan filter untuk menampilkan data mata uji">
                    {permission['prodi.kegiatan-akademik.setup-mata-uji.create'] && (
                        <Button onClick={() => setOpen(true)}>
                            <Plus size={16} />
                            Tambah Mata Uji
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
                        onSubmit={handleFilterChange}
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
                        currentPage={1}
                        perPage={10}
                        url={route('kapmb.setup-pmb.gelombang.index')}
                        placeholder="Cari mahasiswa..."
                    />
                    <TableCard className="mt-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-8">#</TableHead>
                                    <TableHead>Kode</TableHead>
                                    <TableHead>Ujian</TableHead>
                                    <TableHead>Keterangan</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {setup_mata_uji.data.length > 0 ? (
                                    setup_mata_uji.data.map((mahasiswa) => (
                                        <Fragment key={mahasiswa.id}>
                                            <TableRow onClick={() => handleToggleRow(mahasiswa.id)} className="cursor-pointer hover:bg-muted/50">
                                                <TableCell className="text-center">
                                                    {openRowId === mahasiswa.id ? (
                                                        <ChevronUp className="h-4 w-4" />
                                                    ) : (
                                                        <ChevronDown className="h-4 w-4" />
                                                    )}
                                                </TableCell>
                                                <TableCell>{mahasiswa.kode}</TableCell>
                                                <TableCell className="font-medium">{mahasiswa.kegiatan_id}</TableCell>
                                                <TableCell>{mahasiswa.isi_materi}</TableCell>
                                                <TableCell>{statusBadge(mahasiswa.status, 'Aktif', 'Tidak Aktif')}</TableCell>
                                                <TableCell>
                                                    {permission['prodi.kegiatan-akademik.setup-mata-uji.update'] && (
                                                        <ActionButton
                                                            permissionPrefix="prodi.kegiatan-akademik.setup-mata-uji"
                                                            isModal={true}
                                                            actionEdit={() => onHandleEdit(mahasiswa)}
                                                            withDelete={true}
                                                        />
                                                    )}
                                                </TableCell>
                                            </TableRow>
                                        </Fragment>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={6} className="text-center">
                                            Tidak ada data
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableCard>
                </CardContent>
            </Card>
            <AddModal open={open} onOpenChange={onHandleClose} type={type} editing={editing} />
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
