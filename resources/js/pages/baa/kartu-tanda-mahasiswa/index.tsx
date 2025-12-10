
import { Header } from '@/components/header';
import { FieldConfig, InputGenerator } from '@/components/shared/input-generator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useInitials } from '@/hooks/use-initials';
import AppLayout from '@/layouts/app-layout';
import { PageProps } from '@/types';
import { Mahasiswa } from '@/types/mahasiswa/mahasiswa';
import { Fakultas } from '@/types/master-data/fakultas';
import { Kampus } from '@/types/master-data/kampus';
import { Prodi } from '@/types/master-data/prodi';
import { StatusMahasiswa } from '@/types/master-data/referensi/status-mahasiswa';
import { Head, router, usePage } from '@inertiajs/react';
import { Check, FileText, Handshake, Image, Mars, Venus } from 'lucide-react';
import React, { useState } from 'react';

interface IndexProps extends PageProps {
    setup_fakultas: Fakultas[];
    setup_prodi: Prodi[];
    setup_kampus: Kampus[];
    setup_status_mahasiswa: StatusMahasiswa[];
    mahasiswa: {
        data: Mahasiswa[];
    };
    currentPage: number;
    perPage: number;
}

interface FilterKtm {
    kampus_id: string;
    prodi_id: string;
    tahun_akademik_id: string;
    fakultas_id: string;
    status_mahasiswa_id: string;
    mahasiswa_id: string;
}

const Index = () => {
    const { mahasiswa, currentPage, perPage } = usePage<IndexProps>().props;

    const getInitials = useInitials();

    const url = new URLSearchParams(window.location.search);

    const [openRowId, setOpenRowId] = useState<string | null>(null);

    const handleToggleRow = (rowId: string) => {
        setOpenRowId(openRowId === rowId ? null : rowId);
    };

    const filter: FieldConfig[] = [
        {
            name: 'fakultas_id',
            label: 'Fakultas',
            placeholder: 'Pilih Fakultas',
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
            name: 'status_mahasiswa_id',
            label: 'Status Mahasiswa',
            placeholder: 'Pilih Status Mahasiswa',
            defaultValue: url.get('status_mahasiswa_id') ?? '',
            type: 'combobox',
            endpoint: route('filter.status-mahasiswa').toString(),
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
            name: 'mahasiswa_id',
            label: 'Nim / Mahasiswa',
            placeholder: 'Pilih Nim / Mahasiswa',
            defaultValue: url.get('mahasiswa_id') ?? '',
            type: 'combobox',
            endpoint: route('filter.mahasiswa').toString(),
            searchKey: 'q',
            delay: 300,
            colSpan: 2,
        },
    ];

    const onHandleFilter = (formData: FilterKtm) => {


        // Create URLSearchParams from the form data
        const params = new URLSearchParams();

        // Iterate through filter fields and add non-empty values to params
        filter.forEach((field) => {
            const value = formData[field.name as keyof typeof formData];
            if (value && value !== '') {
                params.set(field.name, value);
            }
        });

        // Navigate with the new query parameters
        router.get(window.location.pathname, Object.fromEntries(params.entries()), {
            preserveState: true,
            replace: true,
        });
    };

    const handleImage = () => {
        console.log('Image clicked');
    };
    const handleFile = () => {
        console.log('File clicked');
    };

    const handleCard = (item: Mahasiswa, isTerima: boolean) => {
        // console.log('Card clicked for item:', item, 'isTerima:', isTerima);

        router.post(
            route('baa.kartu-tanda-mahasiswa.update-or-create-card'),
            {
                nim: item.nim,
                fakultas_id: item.fakultas_id,
                terima: isTerima,
            },
            {
                onSuccess: () => {
                    console.log('Card updated/created successfully');
                },
                onError: (errors) => {
                    console.error('Error updating/creating card:', errors);
                },
            },
        );
    };

    return (
        <div className="bg-background">
            <Head title="Kartu Tanda Mahasiswa" />
            <div className="w-full">
                <Header title="Kartu Tanda Mahasiswa" subtitle="Gunakan filter untuk menampilkan data mahasiswa" />
            </div>

            <Card className="m-6">
                <CardHeader>
                    <CardTitle>Filter Akademik</CardTitle>
                </CardHeader>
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
                        url={route('baa.kartu-tanda-mahasiswa.index')}
                        placeholder="Cari kartu tanda mahasiswa..."
                    />
                    <TableCard className="mt-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-8">#</TableHead>
                                    <TableHead>NPM</TableHead>
                                    <TableHead>Nama</TableHead>
                                    <TableHead>Prodi</TableHead>
                                    <TableHead>Status | Opsi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {mahasiswa?.data.length > 0 ? (
                                    mahasiswa?.data?.map((item, idx) => (
                                        <TableRow
                                            key={`mahasiswa-${item?.id}`}
                                            onClick={() => handleToggleRow(item?.id)}
                                            className="cursor-pointer hover:bg-muted/50"
                                        >
                                            <TableCell>{idx + 1}</TableCell>
                                            <TableCell>
                                                {item?.nim}{' '}
                                                {item?.biodata?.jenis_kelamin === 'Perempuan' || item.biodata?.jenis_kelamin === 'P' ? (
                                                    <Mars size={16} className="inline-block text-red-500" />
                                                ) : (
                                                    <Venus size={16} className="inline-block text-blue-500" />
                                                )}
                                            </TableCell>
                                            <TableCell className="font-medium">
                                                <div>
                                                    <p className="text-base font-semibold">{item?.nama}</p>

                                                    <Separator className="my-2" />
                                                    <Avatar>
                                                        <AvatarImage src={item?.foto} alt="@evilrabbit" />
                                                        <AvatarFallback>{getInitials(item?.nama ?? '')}</AvatarFallback>
                                                    </Avatar>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div>
                                                    <div className="flex items-start justify-start gap-x-1">
                                                        <p>{item?.prodi?.kode_prodi}</p>
                                                        <p className="text-xs font-medium">
                                                            <span>{item?.kampus?.kode}</span>
                                                            <span> - </span>
                                                            <span>{item?.pmb_id}</span>
                                                        </p>
                                                    </div>
                                                    <Separator className="my-2" />
                                                    <p>{item?.prodi?.nama_prodi}</p>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div>
                                                    <div className="flex items-start justify-start gap-x-1">
                                                        {item?.card !== null ? (
                                                            item?.card?.terima === 1 ? (
                                                                <Button variant="green" size="icon" onClick={() => handleCard(item, false)}>
                                                                    <Check size={24} />
                                                                </Button>
                                                            ) : (
                                                                <Button size="icon" onClick={() => handleCard(item, true)}>
                                                                    <Handshake size={24} />
                                                                </Button>
                                                            )
                                                        ) : (
                                                            <Button size="icon" onClick={() => handleCard(item, true)}>
                                                                <Handshake size={24} />
                                                            </Button>
                                                        )}
                                                    </div>
                                                    <Separator className="my-2" />
                                                    <div className="flex items-center justify-start space-x-2" onClick={handleImage}>
                                                        <div className="rounded-md bg-white p-2 shadow-sm">
                                                            <Image size={20} />
                                                        </div>

                                                        <div className="rounded-md bg-white p-2 shadow-sm" onClick={handleFile}>
                                                            <FileText size={20} />
                                                        </div>
                                                        <span>{item?.card?.cetak_kartu ?? 0}</span>
                                                        <span>X</span>
                                                    </div>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={5} className="text-center">
                                            Tidak ada data item?.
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
