import { Header } from '@/components/header';
import { AsyncComboboxField } from '@/components/shared/async-combobox-field';
import { ComboboxField } from '@/components/shared/combobox-field';
import { InfoItem } from '@/components/shared/info-item';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { User } from '@/types';
import { Mahasiswa } from '@/types/mahasiswa/mahasiswa';
import { Khs } from '@/types/trx/khs';
import { Krs } from '@/types/trx/krs';
import { Head, router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export type TypeProps = {
    tahun_id: Khs[];
    krs: Krs[];
    user: User;
    mahasiswa: Mahasiswa;
};

const Index = () => {
    const { tahun_id, krs, user, mahasiswa } = usePage<TypeProps>().props;

    const roles = user.role_name === 'MAHASISWA' ? mahasiswa.id.toString() : new URLSearchParams(window.location.search).get('mahasiswa_id');

    const [input, setInput] = useState({
        mahasiswa_id: roles ?? '',
        tahun_id: new URLSearchParams(window.location.search).get('tahun_id') ?? '',
    });

    // Auto-set mahasiswa_id query param for mahasiswa role
    useEffect(() => {
        if (user.role_name === 'MAHASISWA' && mahasiswa?.id) {
            const url = new URL(window.location.href);
            const currentMahasiswaId = url.searchParams.get('mahasiswa_id');

            if (currentMahasiswaId !== mahasiswa.id.toString()) {
                url.searchParams.set('mahasiswa_id', mahasiswa.id.toString());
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
    }, [user.role_name, mahasiswa?.id]);

    const handleMahasiswaChange = (value: string) => {
        setInput({ ...input, mahasiswa_id: value });
        const url = new URL(window.location.href);
        url.searchParams.set('mahasiswa_id', value);
        router.get(window.location.pathname + url.search, {}, { preserveState: true, replace: true });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const url = new URL(window.location.href);
        url.searchParams.set('mahasiswa_id', input.mahasiswa_id);
        url.searchParams.set('tahun_id', input.tahun_id);

        router.get(window.location.pathname + url.search, {}, { preserveState: true, replace: true });
    };

    return (
        <div>
            <Head title="Presensi/Kehadiran Mahasiswa" />
            <Header title="Presensi/Kehadiran Mahasiswa" />
            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Filter Akademik</CardTitle>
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
                            placeholder="Pilih tahun akademik..."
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

            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Daftar KRS Matakuliah 202323</CardTitle>
                </CardHeader>
                <CardContent>
                    <TableFilter withFilterPage={true} currentPage={1} perPage={10} placeholder="Cari matakuliah..." url="" />
                    <TableCard className="mt-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>#</TableHead>
                                    <TableHead>Waktu</TableHead>
                                    <TableHead>Kode MK</TableHead>
                                    <TableHead>Matkul</TableHead>
                                    <TableHead>SKS</TableHead>
                                    <TableHead>Kelas</TableHead>
                                    <TableHead>Dosen</TableHead>
                                    <TableHead>Opsi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {krs?.length > 0 ? (
                                    krs?.map((item, index) => (
                                        <TableRow key={item.id}>
                                            <TableCell>{index + 1}</TableCell>
                                            <TableCell className="capitalize">
                                                {item.jadwal?.nama_hari} {item.jadwal?.jam_mulai} - {item.jadwal?.jam_selesai}
                                            </TableCell>
                                            <TableCell>{item?.mk_kode}</TableCell>
                                            <TableCell>{item?.mk_nama}</TableCell>
                                            <TableCell>{item?.sks}</TableCell>
                                            <TableCell>
                                                <InfoItem value={item?.jadwal?.kelas?.nama ?? ''} subvalue={item?.jadwal?.program?.kode} />
                                            </TableCell>
                                            <TableCell>{item?.dosen?.name}</TableCell>
                                            <TableCell
                                                className="w-20 p-2"
                                                onClick={() => router.get(route('mahasiswa.presensi-mahasiswa.isi-daftar-hadir', { id: item.uuid }))}
                                            >
                                                <Button variant="yellow">Isi Daftar Hadir</Button>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={8} className="text-center">
                                            Tidak ada data KRS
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
