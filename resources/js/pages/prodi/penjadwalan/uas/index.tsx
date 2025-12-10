'use client';

import { Header } from '@/components/header';
import { FieldConfig, InputGenerator } from '@/components/shared/input-generator';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { ArrowRight, Sofa } from 'lucide-react';
import React from 'react';
import { FilterKtm } from '../../beasiswa';
import SetupTabs from '../tabs';
import { PenjadwalanProps } from '../uts';
import { getHariTanggal, getNamaHari } from '@/utils';

const url = new URLSearchParams(window.location.search);

const filter: FieldConfig[] = [
    {
        name: 'tahun_id',
        label: 'Tahun akademik',
        placeholder: 'Pilih tahun akademik',
        defaultValue: url.get('tahun_id') ?? '',
        type: 'combobox',
        endpoint: route('filter.tahun').toString(),
        searchKey: 'q',
        delay: 300,
    },
    {
        name: 'kampus_id',
        label: 'Kampus',
        placeholder: 'Pilih Kampus',
        defaultValue: url.get('kampus_id') ?? '',
        type: 'combobox',
        endpoint: route('filter.kampus').toString(),
        searchKey: 'q',
        delay: 300,
    },
    {
        name: 'fakultas_id',
        label: 'Fakultas',
        placeholder: 'Pilih fakultas',
        defaultValue: url.get('fakultas_id') ?? '',
        type: 'combobox',
        endpoint: route('filter.fakultas').toString(),
        searchKey: 'q',
        delay: 300,
    },
    {
        name: 'prodi_id',
        label: 'Program Studi',
        placeholder: 'Pilih Program Studi',
        defaultValue: url.get('prodi_id') ?? '',
        type: 'combobox',
        endpoint: route('filter.prodi').toString(),
        searchKey: 'q',
        delay: 300,
    },
    {
        name: 'matkul',
        label: 'Nama Mata Kuliah',
        placeholder: 'Pilih Mata Kuliah',
        defaultValue: url.get('matkul') ?? '',
        type: 'text',
        colSpan: 2,
    },
];

const Index = ({ jadwal_kuliah, currentPage, perPage }: PenjadwalanProps) => {
    const onHandleFilter = (formData: FilterKtm) => {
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

    return (
        <div className="bg-background">
            <Head title="Penjadwalan UAS" />
            <div className="w-full">
                <Header title="Penjadwalan UAS" subtitle="Gunakan filter untuk menampilkan data mahasiswa" />
            </div>

            <div className="px-4">
                <SetupTabs />
            </div>

            <Card className="m-4">
                <CardContent>
                    <InputGenerator
                        fields={filter}
                        columns={2}
                        onSubmit={onHandleFilter}
                        footer={
                            <Button variant="primary" type="submit">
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
                        placeholder="Cari penjadwalan uas..."
                    />
                    <TableCard className="mt-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-8">#</TableHead>
                                    <TableHead>Matkul</TableHead>
                                    <TableHead>Kelas</TableHead>
                                    <TableHead>Ujian</TableHead>
                                    <TableHead>Jam</TableHead>
                                    <TableHead>Kursi</TableHead>
                                    <TableHead>Opsi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {jadwal_kuliah?.data.length > 0 ? (
                                    jadwal_kuliah?.data?.map((item, idx) => (
                                        <TableRow className="cursor-pointer hover:bg-muted/50" key={`uts-${idx}`}>
                                            <TableCell className="px-3 text-center">
                                                <div>{(currentPage - 1) * perPage + idx + 1}</div>
                                                <div>#{item?.mk_kode}</div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="w-full max-w-3xl">
                                                    <div>
                                                        <div className="flex items-start gap-0.5">
                                                            <h4 className="font-semibold">{item?.matakuliah?.master_mk?.nama}</h4>
                                                            <span className="text-[10px]">{item?.matakuliah?.singkatan}</span>
                                                        </div>
                                                        <div className="flex items-center gap-x-0.5 text-sm">
                                                            (<span className="font-semibold">{getNamaHari(item?.tanggal_mulai)}</span>,{' '}
                                                            {item?.jam_mulai} <ArrowRight size={16} /> {item?.jam_selesai})
                                                        </div>
                                                    </div>
                                                    <div className="flex items-start justify-end gap-1">
                                                        <span className="font-semibold">Dosen :</span>
                                                        <span className="italic">{item?.dosen?.name}</span>
                                                        <span className="text-[10px] italic">{item?.dosen?.role_name}</span>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell className="font-medium">
                                                <div className="flex flex-col items-center gap-3">
                                                    <span className="font-semibold">{item?.kelas?.nama}</span>
                                                    <span>#</span>
                                                    <div className="text-center">
                                                        <div>Mahasiswa</div>
                                                        <div className="font-semibold">22</div>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex flex-col items-start">
                                                    {/* Sabtu,
                                                                                    <span> 14-08-2025</span> */}
                                                    {getHariTanggal(item?.tanggal_uts_mulai)}
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-1">
                                                    {item?.jam_mulai} <ArrowRight size={16} /> {item?.jam_selesai}
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div>
                                                    <Sofa size={20} />
                                                    <span>
                                                        # Mahasiswa: <span className="font-semibold">{item?.kapasitas}</span>
                                                    </span>
                                                </div>
                                            </TableCell>
                                            <TableCell>aksi</TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={7} className="text-center">
                                            Data tidak ditemukan
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableCard>
                </CardContent>
            </Card>
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
