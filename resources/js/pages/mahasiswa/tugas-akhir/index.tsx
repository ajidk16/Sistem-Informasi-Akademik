import { Header } from '@/components/header';
import { ComboboxField } from '@/components/shared/combobox-field';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { useState } from 'react';

const Index = () => {
    const [input, setInput] = useState({
        tahun_id: '',
        prodi_id: '',
        fakultas_id: '',
        kampus_id: '',
    });

    const filterAkademik = [
        {
            key: 'tahun_id',
            label: 'Tahun Akademik',
            placeholder: 'Pilih tahun akademik...',
            options: [
                { value: '2021/2022', label: '2021/2022' },
                { value: '2022/2023', label: '2022/2023' },
                { value: '2023/2024', label: '2023/2024' },
            ],
        },
        {
            key: 'prodi_id',
            label: 'Program Studi',
            placeholder: 'Pilih program studi...',
            options: [
                { value: 'TI', label: 'Teknik Informatika' },
                { value: 'SI', label: 'Sistem Informasi' },
                { value: 'SK', label: 'Sistem Komputer' },
            ],
        },
        {
            key: 'fakultas_id',
            label: 'Fakultas',
            placeholder: 'Pilih fakultas...',
            options: [
                { value: 'FTI', label: 'Fakultas Teknologi Informasi' },
                { value: 'FEB', label: 'Fakultas Ekonomi dan Bisnis' },
                { value: 'FH', label: 'Fakultas Hukum' },
            ],
        },
        {
            key: 'kampus_id',
            label: 'Kampus',
            placeholder: 'Pilih kampus...',
            options: [
                { value: 'Kampus A', label: 'Kampus A' },
                { value: 'Kampus B', label: 'Kampus B' },
                { value: 'Kampus C', label: 'Kampus C' },
            ],
        },
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission
        console.log('Form submitted:', input);
    };

    return (
        <div>
            <Head title="Info Skripsi Tugas Akhir" />
            <Header title="Info Skripsi Tugas Akhir" />
            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Filter Akademik</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                        {filterAkademik.map(({ key, label, placeholder, options }) => (
                            <ComboboxField
                                key={key}
                                label={label}
                                placeholder={placeholder}
                                value={input[key as keyof typeof input]}
                                onChange={(value) => setInput({ ...input, [key]: value })}
                                options={options}
                            />
                        ))}
                    </div>
                    <Button onClick={handleSubmit}>Tampilkan</Button>
                </CardContent>
            </Card>

            <Card className="m-4">
                <CardHeader>
                    <div className="flex w-full items-center justify-between">
                        <CardTitle>Daftar Nilai</CardTitle>
                        <div className="flex gap-2">
                            <Button>KHS</Button>
                            <Button variant="green">Transkrip</Button>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <TableFilter withFilterPage={true} currentPage={1} perPage={10} placeholder="Cari matakuliah..." url="" />
                    <TableCard className="mt-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[100px]">
                                        <div className="flex items-center gap-2">NPM</div>
                                    </TableHead>
                                    <TableHead>
                                        <div className="flex items-center gap-2">Nama</div>
                                    </TableHead>
                                    <TableHead>
                                        <div className="flex items-center gap-2">Judul</div>
                                    </TableHead>
                                    <TableHead>
                                        <div className="flex flex-col gap-1">
                                            <div className="flex items-center gap-2 border-b-2 pb-2">Bimbingan</div>
                                            <div className="flex items-center gap-2">Ujian Akhir/Sidang</div>
                                        </div>
                                    </TableHead>
                                    <TableHead>
                                        <div className="flex flex-col gap-1">
                                            <div className="flex items-center gap-2 border-b-2 pb-2">Penguji</div>
                                            <div className="flex items-center gap-2">Catatan Bimbingan</div>
                                        </div>
                                    </TableHead>
                                    <TableHead>
                                        <div className="flex flex-col gap-1">
                                            <div className="flex items-center gap-2 border-b-2 pb-2">JmlBerkas</div>
                                            <div className="flex items-center gap-2">Upload</div>
                                        </div>
                                    </TableHead>
                                    <TableHead>
                                        <div className="flex items-center gap-2">Validasi Wisuda</div>
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <TableRow>
                                    <TableCell>1</TableCell>
                                    <TableCell>MK001</TableCell>
                                    <TableCell>Matematika Dasar</TableCell>
                                    <TableCell>3</TableCell>
                                    <TableCell>A</TableCell>
                                    <TableCell>4.0</TableCell>
                                    <TableCell>80</TableCell>
                                </TableRow>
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
