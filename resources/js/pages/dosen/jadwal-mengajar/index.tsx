'use client';

import { ActionButton } from '@/components/action-button';
import { Header } from '@/components/header';
import PagePagination from '@/components/page-pagination';
import { ComboboxField } from '@/components/shared/combobox-field';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { cn } from '@/lib/utils';
import { User } from '@/types';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { JadwalKuliah } from '@/types/prodi/jadwal-kuliah';
import { Dosen } from '@/types/prodi/presensi-mengajar-dosen';
import { mapPaginationData, usePermissionsMap } from '@/utils';
import { Head, router } from '@inertiajs/react';
import { ArrowRight, Plus } from 'lucide-react';
import React, { Fragment, useEffect, useState } from 'react';

type IndexProps = {
    jadwalKuliah: {
        data: JadwalKuliah[];
    };
    currentPage: number;
    perPage: number;
    tahun_id: TahunAkademik[];
    dosen: Dosen[];
    user: User;
};

const Index = ({ jadwalKuliah, currentPage, perPage, tahun_id, dosen, user }: IndexProps) => {
    const roles = user.role_name === 'DOSEN' ? user.id.toString() : new URLSearchParams(window.location.search).get('dosen_id');

    const [input, setInput] = useState({
        dosen_id: roles ?? '',
        tahun_id: new URLSearchParams(window.location.search).get('tahun_id') || localStorage.getItem('tahun_id')  || '',
    });

    useEffect(() => {
        if (user?.role_name === 'DOSEN' && user?.id) {
            const url = new URL(window.location.href);
            const currentDosenId = url.searchParams.get('dosen_id');

            if (currentDosenId !== user.id.toString()) {
                url.searchParams.set('dosen_id', user.id.toString());
                router.get(
                    window.location.pathname + url.search,
                    {},
                    {
                        preserveState: true,
                        replace: true,
                    },
                );
            }
        }
    }, [user.id, user?.role_name]);

    const params: Record<string, string> = {};
    Object.entries(input).forEach(([key, val]) => {
        if (val && val !== '') {
            params[key] = val as string;
        }
    });

    const paginationData = mapPaginationData(jadwalKuliah);

    const permissions = usePermissionsMap(['dosen.jadwal-mengajar.create', 'dosen.jadwal-mengajar.update', 'dosen.jadwal-mengajar.delete']);

    const onShowClick = () => {
        router.get(window.location.pathname, input, {
            preserveState: true,
            replace: true,
        });
    };

    const handleEdit = (item: JadwalKuliah) => {
        router.get(route('dosen.jadwal-mengajar.edit', { id: item?.uuid }), params, {
            preserveState: true,
            replace: true,
        });
    };

    const handleTambahJadwal = () => {
        router.get(route('dosen.jadwal-mengajar.create'), {
            ...input,
        });
    };

    return (
        <div className="bg-background">
            <Head title="Jadwal Kuliah" />
            <div className="w-full">
                <Header title="Jadwal Kuliah" subtitle="Gunakan filter untuk menampilkan data jadwal kuliah">
                    {permissions['dosen.jadwal-mengajar.create'] && (
                        <Button
                            onClick={handleTambahJadwal}
                            disabled={input.tahun_id === '' || input.dosen_id === ''}
                            className="ml-2 flex items-center gap-2"
                            variant="primary"
                        >
                            <Plus size={16} />
                            Tambah Jadwal Kuliah
                        </Button>
                    )}
                </Header>
            </div>

            <Card className="m-6">
                <CardContent>
                    <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                        <ComboboxField
                            className={cn(user?.role_name === 'DOSEN' && 'hidden')}
                            label="Dosen"
                            placeholder="Pilih dosen"
                            options={dosen.map((dosen) => ({
                                value: dosen.id.toString(),
                                label: dosen.name,
                            }))}
                            value={input.dosen_id}
                            onChange={(value) => setInput({ ...input, dosen_id: value })}
                            disabled={user.role_name === 'DOSEN'}
                        />

                        <ComboboxField
                            label="Tahun Akademik"
                            placeholder="Pilih tahun akademik"
                            options={tahun_id.map((item) => ({
                                value: item?.id.toString(),
                                label: item?.nama_tahun_akademik,
                            }))}
                            value={input.tahun_id}
                            onChange={(value) => setInput({ ...input, tahun_id: value })}
                        />
                    </div>
                    <Button onClick={onShowClick}>Tampilkan</Button>
                </CardContent>
            </Card>

            <Card className="m-6">
                <CardContent className="-mt-4">
                    <TableFilter
                        withFilterPage={true}
                        currentPage={currentPage}
                        perPage={perPage}
                        url={route('dosen.jadwal-mengajar.index')}
                        placeholder="Cari jadwal kuliah..."
                    />
                    <TableCard className="mt-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-8">#</TableHead>
                                    <TableHead>Ruang</TableHead>
                                    <TableHead>Informasi Matkul</TableHead>
                                    <TableHead>Kelas</TableHead>
                                    <TableHead>Dosen</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {jadwalKuliah.data.length > 0 ? (
                                    jadwalKuliah.data.map((item, idx) => (
                                        <Fragment key={item?.id}>
                                            <TableRow className="cursor-pointer hover:bg-muted/50">
                                                <TableCell className="text-center">{idx + 1}</TableCell>
                                                <TableCell>
                                                    <div className="flex items-start text-base">
                                                        {item?.ruang?.kode} <span className="text-xs capitalize">{item?.program.kode}</span>
                                                    </div>
                                                    <div className="flex gap-2 text-xs">
                                                        {item?.jam_mulai.slice(0, 5)} <ArrowRight size={16} />
                                                        {item?.jam_selesai.slice(0, 5)}
                                                    </div>
                                                </TableCell>
                                                <TableCell className="flex items-center gap-1 font-medium">
                                                    {item?.mk_kode}
                                                    <Badge className="bg-green-500 text-white">{item?.sks} sks</Badge> {item?.nama}
                                                </TableCell>
                                                <TableCell>
                                                    <div className="item-center flex flex-col justify-center gap-1 capitalize">
                                                        {`${item?.hari.nama} - ${item?.kelas.nama}`}
                                                    </div>
                                                    <div className="flex items-center gap-1 text-xs">
                                                        {item?.kelas.kapasitas_min} <ArrowRight size={16} /> {item?.kelas.kapasitas_max}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-start justify-center gap-0.5">
                                                        {item?.dosen?.name} <span className="text-[10px]">{item?.dosen?.username}</span>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    {permissions['dosen.jadwal-mengajar.update'] && (
                                                        <ActionButton
                                                            permissionPrefix="dosen.jadwal-mengajar"
                                                            isModal={true}
                                                            actionEdit={() => handleEdit(item)}
                                                        />
                                                    )}
                                                </TableCell>
                                            </TableRow>
                                        </Fragment>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={6} className="text-center">
                                            Tidak ada data jadwal kuliah
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableCard>
                    <PagePagination data={paginationData} />
                </CardContent>
            </Card>
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
