'use client';

import { Header } from '@/components/header';
import { AsyncComboboxField } from '@/components/shared/async-combobox-field';
import { ComboboxField } from '@/components/shared/combobox-field';
import { SelectOption } from '@/components/shared/filter-select-input';
import { InfoItem } from '@/components/shared/info-item';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useInitials } from '@/hooks/use-initials';
import AppLayout from '@/layouts/app-layout';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { Mahasiswa, Pembayaran, TrxBipotMahasiswa } from '@/types/mahasiswa/mahasiswa';
import { Rekening } from '@/types/master-data/rekening';
import { Head, router, usePage } from '@inertiajs/react';
import { BanknoteIcon } from 'lucide-react';
import React, { Fragment, useEffect, useState } from 'react';
import AddModal from './add-modal';
import useHerRegPembayaranStore from './store';
import BayarTarik from './tabs/bayar-&-tarik';
import Bipot from './tabs/bipot';

interface FiltersState {
    tahun_id: string;
}

interface FilterConfig {
    id: keyof FiltersState;
    label: string;
    placeholder: string;
    options: SelectOption[];
}

export type TypeData = {
    tahun_id: TahunAkademik[];
    trx_bipot_mahasiswa: TrxBipotMahasiswa[];
    mahasiswa: Mahasiswa;
    rekening: Rekening[];
    pembayaran: Pembayaran[];
};

const tabs = [
    {
        id: 'bipot',
        label: 'BIPOT',
        content: <Bipot />,
    },
    {
        id: 'bayar_tarik',
        label: 'Bayar & Tarik',
        content: <BayarTarik />,
    },
    {
        id: 'konfirmasi',
        label: 'Konfirmasi',
        content: <div>Konfirmasi</div>,
    },
];

const stateMahasiswa = new URLSearchParams(window.location.search).get('mahasiswa_id');
const stateTahun = new URLSearchParams(window.location.search).get('tahun_id');

const Index = () => {
    const { mahasiswa, tahun_id } = usePage<TypeData>().props;
    const [selectedMahasiswa, setSelectedMahasiswa] = useState<string>(stateMahasiswa ?? '');
    const [filters, setFilters] = useState({
        tahun_id: stateTahun ?? '',
    });
    const [tampilkan, setTampilkan] = useState(false);

    const { bipot, type, editing, setBipot } = useHerRegPembayaranStore();

    const getInitials = useInitials();

    const handleFilterChange = (filterName: keyof typeof filters, value: string) => {
        setFilters((prevFilters) => ({
            ...prevFilters,
            [filterName]: value,
        }));
    };

    const onShowClick = () => {
        router.get(
            window.location.pathname,
            {
                ...filters,
                mahasiswa_id: selectedMahasiswa,
            },
            {
                onSuccess: () => {
                    setTampilkan(false);
                    if (selectedMahasiswa !== '' && filters.tahun_id !== '') {
                        setTampilkan(true);
                    }
                },
                preserveState: true,
                replace: true,
            },
        );
    };

    useEffect(() => {
        if (selectedMahasiswa !== '' && filters.tahun_id !== '') {
            setTampilkan(true);
        } else {
            setTampilkan(false);
        }
    }, [selectedMahasiswa, filters.tahun_id]);

    const filterConfigs: FilterConfig[] = [
        {
            id: 'tahun_id',
            label: 'Tahun Akademik',
            placeholder: 'Pilih Tahun Akademik',
            options: tahun_id.map((tahun) => ({
                value: tahun.id.toString(),
                label: tahun.nama_tahun_akademik,
            })),
        },
    ];

    const handleClose = () => {
        setBipot(false);
    };

    const handleTambahPembayaran = () => {
        router.get(route('bauk.her-reg-pembayaran.tambah-pembayaran'), {
            mahasiswa_id: selectedMahasiswa,
            tahun_id: filters.tahun_id,
        });
    };

    return (
        <div className="bg-background">
            <Head title="Her-Registrasi & Pembayaran Mhsw" />
            <div className="w-full">
                <Header title="Her-Registrasi & Pembayaran Mhsw" />
            </div>

            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Filter Her-Registrasi & Pembayaran Mhs</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                        <AsyncComboboxField
                            label="Nim / Nama Mahasiswa"
                            placeholder="Cari mahasiswa berdasarkan NIM atau nama..."
                            endpoint="/api/v1/master-data/mahasiswa/search"
                            value={selectedMahasiswa}
                            onValueChange={(value) => setSelectedMahasiswa(value)}
                            searchPlaceholder="Ketik NIM atau nama mahasiswa..."
                            emptyMessage="Nim / Nama Mahasiswa tidak ditemukan"
                        />
                        {filterConfigs.map((filter) => (
                            <ComboboxField
                                key={filter.id}
                                label={filter.label}
                                placeholder={filter.placeholder}
                                options={filter.options}
                                value={filters[filter.id]}
                                onChange={(value) => handleFilterChange(filter.id, value)}
                            />
                        ))}
                    </div>
                    <Button className="mt-4" onClick={onShowClick}>
                        Tampilkan
                    </Button>
                </CardContent>
            </Card>
            {tampilkan && (
                <Fragment>
                    <Card className="m-4">
                        <CardHeader>
                            <CardTitle>Data Mahasiswa</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
                                <div>
                                    <Avatar className="h-50 w-50 rounded-xs">
                                        <AvatarImage src="#" alt={mahasiswa?.biodata?.nama ?? '-'} />
                                        <AvatarFallback className="text-3xl text-black dark:text-white">
                                            {getInitials(mahasiswa?.biodata?.nama ?? '-')}
                                        </AvatarFallback>
                                    </Avatar>
                                </div>
                                <div className="col-span-2 grid grid-cols-1 gap-4">
                                    <InfoItem label="Mahasiswa" value={mahasiswa?.biodata?.nama ?? '-'} subvalue="A" />
                                    <InfoItem
                                        label="Program Studi"
                                        value={mahasiswa?.prodi?.nama_prodi ?? '-'}
                                        subvalue={mahasiswa?.prodi?.kode_prodi ?? '-'}
                                    />
                                    <InfoItem label="Pegawai P.A" value={'-'} />
                                    <InfoItem label="Sesi / Jumlah SKS" value={'-'} />
                                    <InfoItem label="SKS Tahun 20092 / Minimum" value={'-'} />
                                </div>
                                <div className="col-span-2 grid grid-cols-1 gap-4">
                                    <InfoItem label="NIM/Kode APL" value={mahasiswa?.nim ?? '-'} />
                                    <InfoItem
                                        label="Program/Kelompok"
                                        value={mahasiswa?.program?.nama ?? '-'}
                                        subvalue={mahasiswa?.program?.kode ?? '-'}
                                    />
                                    <InfoItem label="Masa Studi" value={mahasiswa?.tahun_akademik?.tahun ?? '-'} />
                                    <InfoItem
                                        label="Status Awal/Smst/Mhsw"
                                        value={mahasiswa?.status_awal?.nama ?? '-'}
                                        subvalue={mahasiswa?.status_awal?.kode ?? '-'}
                                    />
                                    <InfoItem label={`IPS / IP Tahun 20092`} value={'-'} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="mt-6 flex items-center justify-center gap-1">
                        <Button>Proses BIPOT</Button>
                        <Button variant="cyan" onClick={() => setBipot(true)}>
                            <BanknoteIcon size={16} /> Tambah BIPOT
                        </Button>
                        <Button variant="green" onClick={handleTambahPembayaran}>
                            <BanknoteIcon size={16} /> Tambah Pembayaran
                        </Button>
                        <Button variant="yellow">Penarikan</Button>
                        <Button variant="yellow">Sejarah Beasiswa</Button>
                        <Button variant="yellow">RAS</Button>
                    </div>

                    <Tabs defaultValue={tabs[1].id} className="mx-4 my-6 space-y-6">
                        <div className="rounded-lg border border-gray-200 bg-white p-1 shadow-none dark:border-gray-700 dark:bg-gray-800">
                            <TabsList className="grid w-full grid-cols-3 gap-1 bg-transparent">
                                {tabs.map((tab) => (
                                    <TabsTrigger
                                        key={tab.id}
                                        value={tab.id}
                                        className="font-medium transition-all duration-200 data-[state=active]:bg-blue-700 data-[state=active]:text-white data-[state=inactive]:text-gray-700 dark:data-[state=inactive]:text-gray-400"
                                    >
                                        {tab.label}
                                    </TabsTrigger>
                                ))}
                            </TabsList>
                        </div>

                        {tabs.map((tab) => (
                            <TabsContent key={tab.id} value={tab.id} className="space-y-4">
                                {tab.content}
                            </TabsContent>
                        ))}
                    </Tabs>
                </Fragment>
            )}

            <AddModal open={bipot} onOpenChange={handleClose} editing={editing} type={type} />
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
