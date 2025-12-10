import { Header } from '@/components/header';
import { ComboboxField } from '@/components/shared/combobox-field';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import React, { useState } from 'react';
import SuratTabs from '..';
import Modal from './modal';

const Index = () => {
    // const { openModal } = useModalStore();
    const [filter, setFilter] = useState({
        tahun_id: '',
        prodi_id: '',
        fakultas_id: '',
        kampus_id: '',
    });

    const filterConfig = [
        {
            label: 'Tahun Akademik',
            placeholder: 'Pilih tahun akademik',
            value: 'tahun_id',
            options: [
                { value: '2021', label: '2021' },
                { value: '2022', label: '2022' },
            ],
        },
        {
            label: 'Prodi',
            placeholder: 'Pilih prodi',
            value: 'prodi_id',
            options: [
                { value: 'prodi1', label: 'Prodi 1' },
                { value: 'prodi2', label: 'Prodi 2' },
            ],
        },
        {
            label: 'Fakultas',
            placeholder: 'Pilih fakultas',
            value: 'fakultas_id',
            options: [
                { value: 'fakultas1', label: 'Fakultas 1' },
                { value: 'fakultas2', label: 'Fakultas 2' },
            ],
        },
        {
            label: 'Kampus',
            placeholder: 'Pilih kampus',
            value: 'kampus_id',
            options: [
                { value: 'kampus1', label: 'Kampus 1' },
                { value: 'kampus2', label: 'Kampus 2' },
            ],
        },
    ];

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

    return (
        <>
            <Head title="Manajemen Tugas Akhir/Tugas Mandiri" />
            <Header title="Manajemen Tugas Akhir/Tugas Mandiri">
                {/* <Button onClick={() => openModal('create-ajukan')}>
                    <Plus size={16} />
                    Tambah Ajukan
                </Button> */}
            </Header>
            <div className="m-4">
                <SuratTabs />
            </div>

            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Filter Akademik</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                        {filterConfig.map((item, index) => (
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

                    <Button onClick={handleFilterSubmit}>Tampilkan</Button>
                </CardContent>
            </Card>

            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Data Penugasan Tahun Akademik {filter.tahun_id}</CardTitle>
                </CardHeader>
                <CardContent>
                    <TableCard>
                        <Table className="p-4">
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Mahasiswa</TableHead>
                                    <TableHead>Penelaah</TableHead>
                                    <TableHead>SemPro</TableHead>
                                    <TableHead>Pembimbing</TableHead>
                                    <TableHead>Pengujian</TableHead>
                                    <TableHead>Opsi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <TableRow>
                                    <TableCell>1</TableCell>
                                    <TableCell>Penelaah 1</TableCell>
                                    <TableCell>SemPro 1</TableCell>
                                    <TableCell>Pembimbing 1</TableCell>
                                    <TableCell>Pengujian 1</TableCell>
                                    <TableCell>Opsi 1</TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </TableCard>
                </CardContent>
            </Card>
            <Modal />
        </>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
