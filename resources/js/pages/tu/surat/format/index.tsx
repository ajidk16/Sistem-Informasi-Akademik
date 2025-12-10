import { Header } from '@/components/header';
import { ComboboxField } from '@/components/shared/combobox-field';
import { Field } from '@/components/shared/field';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import React, { useState } from 'react';
import SuratTabs from '..';

const Index = () => {
    const [filter, setFilter] = useState({
        fakultas_id: '',
        prodi_id: '',
        cari: '',
    });

    const filterConfig = [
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
            label: 'Prodi',
            placeholder: 'Pilih prodi',
            value: 'prodi_id',
            options: [
                { value: 'prodi1', label: 'Prodi 1' },
                { value: 'prodi2', label: 'Prodi 2' },
            ],
        },
    ];

    const handleFilterChange = (field: string, value: string) => {
        setFilter((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleCreate = () => {
        router.get(route('tu.surat.format.create'), filter);
    };

    const handleFilterSubmit = () => {
        router.get(window.location.pathname, filter, {
            preserveState: true,
            replace: true,
        });
    };

    return (
        <>
            <Head title="Klasifikasi Surat" />
            <Header title="Klasifikasi Surat">
                <Button onClick={handleCreate} >
                    {/*disabled={!filter.fakultas_id || !filter.prodi_id || !filter.cari}*/}
                    <Plus size={16} />
                    Tambah Format Surat
                </Button>
            </Header>
            <div className="m-4">
                <SuratTabs />
            </div>

            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Filter Data Format Surat</CardTitle>
                </CardHeader>
                <CardContent>
                    <Field
                        label="Cari"
                        name="cari"
                        type="text"
                        placeholder="Cari mahasiswa berdasarkan NIM atau nama..."
                        value={filter.cari}
                        setValue={(value) => handleFilterChange('cari', value)}
                    />
                    <div className="my-4 grid grid-cols-1 gap-4 md:grid-cols-2">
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
                    <CardTitle>Data Format Surat</CardTitle>
                </CardHeader>
                <CardContent>
                    <TableCard>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Klasifikasi</TableHead>
                                    <TableHead>Format Nomor</TableHead>
                                    <TableHead>Nama</TableHead>
                                    <TableHead>Keterangan</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Opsi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <TableRow>
                                    <TableCell>1</TableCell>
                                    <TableCell>Format 1</TableCell>
                                    <TableCell>Nama 1</TableCell>
                                    <TableCell>Keterangan 1</TableCell>
                                    <TableCell>Status 1</TableCell>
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
