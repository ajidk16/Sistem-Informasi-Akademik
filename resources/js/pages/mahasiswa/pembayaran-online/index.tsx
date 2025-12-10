import { Header } from '@/components/header';
import { AsyncComboboxField } from '@/components/shared/async-combobox-field';
import { ComboboxField } from '@/components/shared/combobox-field';
import DynamicTabs from '@/components/shared/dynamic-tabs';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { User } from '@/types';
import { Mahasiswa, Pembayaran, PembayaranDetail, TrxBipotMahasiswa } from '@/types/mahasiswa/mahasiswa';
import { Khs } from '@/types/trx/khs';
import { Head, router, usePage } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';
import Bipot from './bipot';
import KonfirmasiPembayaran from './konfirmasi-pembayaran';
import Tagihan from './tagihan';

const tabs = [
    {
        id: 'konfirmasi-pembayaran',
        label: 'Konfirmasi Pembayaran',
        content: <KonfirmasiPembayaran />,
    },
    {
        id: 'bipot',
        label: 'BIPOT',
        content: <Bipot />,
    },
    {
        id: 'tagihan',
        label: 'Tagihan & Pembayaran',
        content: <Tagihan />,
    },
];

export type TypeProps = {
    trx_bipot_mahasiswa: TrxBipotMahasiswa[];
    tahun_id: Khs[];
    pembayaran: Pembayaran[];
    pembayaran_detail: PembayaranDetail[];
    summary: {
        total_biaya: number;
        total_bayar: number;
    };
    user: User;
    mahasiswa: Mahasiswa;
};

const Index = () => {
    const { tahun_id, user, mahasiswa } = usePage<TypeProps>().props;

    const roles = user.role_name === 'MAHASISWA' ? mahasiswa.id.toString() : new URLSearchParams(window.location.search).get('mahasiswa_id');

    const url = useMemo(() => new URL(window.location.href), []);

    const [input, setInput] = useState({
        mahasiswa_id: roles ?? '',
        tahun_id: url.searchParams.get('tahun_id') ?? '',
    });

    useEffect(() => {
        if (input.mahasiswa_id) {
            url.searchParams.set('mahasiswa_id', input.mahasiswa_id);
            window.history.replaceState({}, '', url.toString());
        }
    }, [input.mahasiswa_id, url]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        url.searchParams.set('mahasiswa_id', input.mahasiswa_id);
        url.searchParams.set('tahun_id', input.tahun_id);

        router.get(window.location.pathname + url.search, {}, { preserveState: true, replace: true });
    };

    const handleMahasiswaChange = (value: string) => {
        setInput({ ...input, mahasiswa_id: value });
        // Update URL with query parameter
        url.searchParams.set('mahasiswa_id', value);
        router.get(window.location.pathname + url.search, {}, { preserveState: true, replace: true });
    };

    return (
        <div>
            <Head title="Pembayaran Online" />
            <Header title="Pembayaran Online" />
            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Cari Mahasiswa</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                        <AsyncComboboxField
                            label="Nim / Nama Mahasiswa"
                            placeholder="Cari mahasiswa berdasarkan NIM atau nama..."
                            endpoint="/api/v1/master-data/mahasiswa/search"
                            value={input.mahasiswa_id}
                            onValueChange={(value) => handleMahasiswaChange(value)}
                            searchPlaceholder="Ketik NIM atau nama mahasiswa..."
                            emptyMessage="Nim / Nama Mahasiswa tidak ditemukan"
                            disabled={user.role_name === 'MAHASISWA'}
                        />
                        <ComboboxField
                            label="Tahun Akademik"
                            placeholder="Pilih tahun akademik"
                            value={input.tahun_id}
                            onChange={(value) => setInput({ ...input, tahun_id: value })}
                            options={tahun_id.map((item) => ({
                                value: item?.tahun_akademik?.id?.toString(),
                                label: item?.tahun_akademik?.nama_tahun_akademik,
                            }))}
                        />
                    </div>
                    <Button onClick={handleSubmit}>Tampilkan</Button>
                </CardContent>
            </Card>

            <DynamicTabs tabs={tabs} />
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
