import { ActionButton } from '@/components/action-button';
import { Header } from '@/components/header';
import { AsyncComboboxField } from '@/components/shared/async-combobox-field';
import { ComboboxField } from '@/components/shared/combobox-field';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Mahasiswa } from '@/types/mahasiswa/mahasiswa';
import { Fakultas } from '@/types/master-data/fakultas';
import { Kampus } from '@/types/master-data/kampus';
import { Prodi } from '@/types/master-data/prodi';
import { StatusMahasiswa } from '@/types/master-data/referensi/status-mahasiswa';
import { usePermissionsMap } from '@/utils';
import { Head, router, usePage } from '@inertiajs/react';
import React, { Fragment, useState } from 'react';

type MahasiswaProps = {
    status_mhs_id: StatusMahasiswa[];
    prodi: Prodi[];
    kampus: Kampus[];
    fakultas: Fakultas[];
    mahasiswa?: {
        data: Mahasiswa[];
    };
};

const filterConfig = ({ status_mhs_id, prodi, kampus, fakultas }: MahasiswaProps) => [
    {
        label: 'Status Mahasiswa',
        placeholder: 'Pilih status mahasiswa',
        value: 'status_mhs_id',
        options: status_mhs_id.map((status) => ({
            value: status.id.toString(),
            label: `${status.kode} - ${status.nama}`,
        })),
    },
    {
        label: 'Prodi',
        placeholder: 'Pilih prodi',
        value: 'prodi_id',
        options: prodi.map((p) => ({
            value: p.id.toString(),
            label: `${p.kode_prodi} - ${p.nama_prodi}`,
        })),
    },
    {
        label: 'Fakultas',
        placeholder: 'Pilih fakultas',
        value: 'fakultas_id',
        options: fakultas.map((f) => ({
            value: f.id.toString(),
            label: `${f.kode_fakultas} - ${f.nama_fakultas}`,
        })),
    },
    {
        label: 'Kampus',
        placeholder: 'Pilih kampus',
        value: 'kampus_id',
        options: kampus.map((k) => ({
            value: k.id.toString(),
            label: `${k.kode} - ${k.nama}`,
        })),
    },
];

const Index = () => {
    const { status_mhs_id, prodi, kampus, fakultas, mahasiswa } = usePage<MahasiswaProps>().props;

    const url = new URLSearchParams(window.location.search);
    const [filter, setFilter] = useState({
        status_mhs_id: url.get('status_mhs_id') ?? '',
        prodi_id: url.get('prodi_id') ?? '',
        fakultas_id: url.get('fakultas_id') ?? '',
        kampus_id: url.get('kampus_id') ?? '',
        mahasiswa_id: url.get('mahasiswa_id') ?? '',
    });

    const permissions = usePermissionsMap(['master-data.mahasiswa.update']);

    const handleFilterChange = (field: string, value: string) => {
        setFilter((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleFilterSubmit = () => {
        router.get(window.location.pathname, filter, {
            preserveState: true,
            replace: true,
        });
    };

    const handleEdit = (mahasiswa: Mahasiswa) => {
        router.get(`/dashboard/master-data/mahasiswa/pribadi/${mahasiswa.id}/edit`);
        // router.get(route('master-data.mahasiswa.edit', { id: mahasiswa.uuid }));
    };

    return (
        <Fragment>
            <Head title="Master Mahasiswa" />
            <Header title="Master Mahasiswa" />

            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Filter Akademik</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                        {filterConfig({ status_mhs_id, prodi, kampus, fakultas }).map((item, index) => (
                            <ComboboxField
                                key={index}
                                label={item.label}
                                placeholder={item.placeholder}
                                value={filter[item.value as keyof typeof filter] ?? ''}
                                onChange={(value) => handleFilterChange(item.value, value)}
                                options={item.options}
                            />
                        ))}
                    </div>
                    <AsyncComboboxField
                        label="NPM / Nama"
                        placeholder="Cari mahasiswa berdasarkan NIM atau nama..."
                        endpoint="/api/v1/master-data/mahasiswa/search"
                        value={filter.mahasiswa_id}
                        onValueChange={(value) => handleFilterChange('mahasiswa_id', value)}
                        searchPlaceholder="Ketik NIM atau nama mahasiswa..."
                        emptyMessage="Nim / Nama Mahasiswa tidak ditemukan"
                    />

                    <Button className="mt-4" onClick={handleFilterSubmit}>
                        Tampilkan
                    </Button>
                </CardContent>
            </Card>

            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Data Penugasan Tahun Akademik {filter.status_mhs_id}</CardTitle>
                </CardHeader>
                <CardContent>
                    <TableCard>
                        <Table className="p-4">
                            <TableHeader>
                                <TableRow>
                                    <TableHead>#</TableHead>
                                    <TableHead>NPM</TableHead>
                                    <TableHead>Nama</TableHead>
                                    <TableHead>Jenis Kelamin</TableHead>
                                    <TableHead>TTL</TableHead>
                                    <TableHead>Akademik Prodi</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Kontak</TableHead>
                                    <TableHead>Opsi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {mahasiswa?.data && mahasiswa.data.length > 0 ? (
                                    mahasiswa.data.map((item, index) => (
                                        <TableRow key={index}>
                                            <TableCell>{index + 1}</TableCell>
                                            <TableCell>{item?.nim}</TableCell>
                                            <TableCell>{item?.nama}</TableCell>
                                            <TableCell>{item?.biodata?.jenis_kelamin ?? '-'}</TableCell>
                                            <TableCell>{item?.biodata?.tanggal_lahir ?? '-'}</TableCell>
                                            <TableCell>{item?.prodi?.kode_prodi ?? '-'}</TableCell>
                                            <TableCell>{item?.biodata?.nama ?? '-'}</TableCell>
                                            <TableCell>{item?.biodata?.whatsapp ?? '-'}</TableCell>
                                            <TableCell>
                                                {permissions['master-data.mahasiswa.update'] && (
                                                    <ActionButton
                                                        isModal={true}
                                                        permissionPrefix="master-data.mahasiswa"
                                                        actionEdit={() => handleEdit(item)}
                                                    />
                                                )}
                                                {permissions['master-data.mahasiswa.delete'] && <Button>Hapus</Button>}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={9} className="text-center">
                                            Data tidak ditemukan
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableCard>
                </CardContent>
            </Card>
        </Fragment>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
