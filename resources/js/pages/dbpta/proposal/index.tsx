import { Header } from '@/components/header';
import { InfoItem } from '@/components/shared/info-item';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useInitials } from '@/hooks/use-initials';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import React from 'react';

const Index = () => {
    const getInitials = useInitials();

    return (
        <>
            <Head title="Proposal" />
            <Header title="Proposal" />

            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Data Mahasiswa</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
                        <div className="">
                            <Avatar className="h-50 w-50 overflow-hidden rounded-full">
                                <AvatarImage src={''} alt={'-'} />
                                <AvatarFallback className="rounded-lg bg-neutral-200 text-3xl text-black dark:bg-neutral-700 dark:text-white">
                                    {getInitials('-')}
                                </AvatarFallback>
                            </Avatar>
                        </div>
                        <div className="col-span-2 grid grid-cols-1 gap-4">
                            <InfoItem label="Mahasiswa" value={'-'} subvalue="A" />
                            <InfoItem label="Program Studi" value={'-'} subvalue="T1 - S1" />
                            <InfoItem label="Pegawai P.A" value="Belum diset" />
                            <InfoItem label="Sesi / Jumlah SKS" value="Belum diset" />
                        </div>
                        <div className="col-span-2 grid grid-cols-1 gap-4">
                            <InfoItem label="NIM/Kode APL" value={'-'} />
                            <InfoItem label="Program/Kelompok" value={'-'} subvalue={'-'} />
                            <InfoItem label="Masa Studi" value={'-'} />
                            <InfoItem label="Status Awal/Smst/Mhsw" value={'-'} subvalue={'-'} />
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Berkas Proposal</CardTitle>
                    <CardDescription>Mahasiswa dapat mengajukan proposal Max Sebanyak 3X proposal dengan Tiga Judul yang berbeda</CardDescription>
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
                        <Table className="p-4">
                            <TableHeader>
                                <TableRow>
                                    <TableHead>#</TableHead>
                                    <TableHead>Tahun Akademik</TableHead>
                                    <TableHead>Tanggal Pengajuan</TableHead>
                                    <TableHead>Umur Ajuan</TableHead>
                                    <TableHead>Judul</TableHead>
                                    <TableHead>Berkas & Hasil</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Opsi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <TableRow>
                                    <TableCell>1</TableCell>
                                    <TableCell>2022/2023</TableCell>
                                    <TableCell>2022-12-01</TableCell>
                                    <TableCell>1 Bulan</TableCell>
                                    <TableCell>Judul Proposal 1</TableCell>
                                    <TableCell>Berkas 1</TableCell>
                                    <TableCell>Disetujui</TableCell>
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
