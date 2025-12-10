import { Header } from '@/components/header';
import { AsyncComboboxField } from '@/components/shared/async-combobox-field';
import { ComboboxField } from '@/components/shared/combobox-field';
import { InfoItem } from '@/components/shared/info-item';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useInitials } from '@/hooks/use-initials';
import AppLayout from '@/layouts/app-layout';
import { User } from '@/types';
import { Mahasiswa } from '@/types/mahasiswa/mahasiswa';
import { Khs } from '@/types/trx/khs';
import { Krs } from '@/types/trx/krs';
import { Head, router, usePage } from '@inertiajs/react';
import { Fragment, useEffect, useState } from 'react';

type NilaiSemesterProps = {
    tahun_id: Khs[];
    roles: string;
    krs: Krs[];
    mahasiswa: Mahasiswa;
    user: User;
};

const Index = () => {
    const { tahun_id, user, krs, mahasiswa } = usePage<NilaiSemesterProps>().props;

    console.log('krs kdoe ', krs);

    const [tampilkan, setTampilkan] = useState(false);

    const getInitials = useInitials();

    const roles = user?.role_name === 'MAHASISWA' ? mahasiswa.id.toString() : new URLSearchParams(window.location.search).get('mahasiswa_id');

    const [input, setInput] = useState({
        mahasiswa_id: roles ?? '',
        tahun_id: new URLSearchParams(window.location.search).get('tahun_id') ?? '',
    });

    useEffect(() => {
        if (user?.role_name === 'MAHASISWA' && mahasiswa?.id) {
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
    }, [user?.role_name, mahasiswa?.id]);

    const handleMahasiswaChange = (value: string) => {
        setInput({ ...input, mahasiswa_id: value });
        const url = new URL(window.location.href);
        url.searchParams.set('mahasiswa_id', value);
        router.get(window.location.pathname + url.search, {}, { preserveState: true, replace: true });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission
        if (!input.mahasiswa_id || !input.tahun_id) return;

        setTampilkan(false);
        router.get(window.location.pathname, input, {
            preserveState: true,
            replace: true,
            onSuccess: () => {
                if (input.mahasiswa_id !== '' && input.tahun_id !== '') {
                    setTampilkan(true);
                }
            },
        });
    };

    return (
        <div>
            <Head title="Nilai Semester Mahasiswa" />
            <Header title="Nilai Semester Mahasiswa" />
            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Filter Akademik</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                        <AsyncComboboxField
                            label="NIM / Nama Mahasiswa"
                            placeholder="Cari mahasiswa berdasarkan NIM atau nama..."
                            endpoint="/api/v1/master-data/mahasiswa/search"
                            value={input.mahasiswa_id}
                            onValueChange={(value) => handleMahasiswaChange(value)}
                            searchPlaceholder="Ketik NIM atau nama mahasiswa..."
                            emptyMessage="Nim / Nama Mahasiswa tidak ditemukan"
                            disabled={user?.role_name === 'MAHASISWA'}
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

            {tampilkan && (
                <Fragment>
                    <Card className="m-4">
                        <CardHeader>
                            <CardTitle>Data Mahasiswa</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
                                <div className="">
                                    <Avatar className="h-50 w-50 overflow-hidden rounded-full">
                                        <AvatarImage src={mahasiswa?.foto ?? ''} alt={mahasiswa?.nama} />
                                        <AvatarFallback className="rounded-lg bg-neutral-200 text-3xl text-black dark:bg-neutral-700 dark:text-white">
                                            {getInitials(mahasiswa?.nama ?? '-')}
                                        </AvatarFallback>
                                    </Avatar>
                                </div>
                                <div className="col-span-2 grid grid-cols-1 gap-4">
                                    <InfoItem label="Mahasiswa" value={mahasiswa?.nama ?? '-'} subvalue="A" />
                                    <InfoItem
                                        label="Program Studi"
                                        subvalue={mahasiswa?.prodi?.kode_prodi ?? '-'}
                                        value={mahasiswa?.prodi?.nama_prodi ?? '-'}
                                    />
                                    <InfoItem label="Pegawai P.A" value="Belum diset" />
                                    <InfoItem
                                        label="Sesi / Jumlah SKS"
                                        value={`${mahasiswa?.total_sks ?? '-'}/${mahasiswa?.prodi?.nama_sesi ?? '-'}`}
                                    />
                                </div>
                                <div className="col-span-2 grid grid-cols-1 gap-4">
                                    <InfoItem label="NIM/Kode APL" value={mahasiswa?.nim ?? '-'} />
                                    <InfoItem
                                        label="Program/Kelompok"
                                        value={mahasiswa?.program?.nama ?? '-'}
                                        subvalue={mahasiswa?.program?.kode ?? '-'}
                                    />
                                    <InfoItem label="Masa Studi" value="20241 − 20302" />
                                    <InfoItem
                                        label="Status Awal/Smst/Mhsw"
                                        value={mahasiswa?.status_awal?.nama ?? '-'}
                                        subvalue={mahasiswa?.status_awal?.kode ?? '-'}
                                    />
                                </div>
                            </div>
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
                                            <TableHead>#</TableHead>
                                            <TableHead>Kode</TableHead>
                                            <TableHead>Nama Matkul</TableHead>
                                            <TableHead>SKS</TableHead>
                                            <TableHead>Grade</TableHead>
                                            <TableHead>Bobot</TableHead>
                                            <TableHead>Nilai</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    {krs.length > 0 ? (
                                        <TableBody>
                                            {krs.map((item, index) => (
                                                <TableRow key={`nilai-semester-${item.id}`}>
                                                    <TableCell>{index + 1}</TableCell>
                                                    <TableCell>{item?.mk_kode ?? '-'}</TableCell>
                                                    <TableCell>{item?.mk_nama ?? '-'}</TableCell>
                                                    <TableCell>{item?.sks ?? '-'}</TableCell>
                                                    <TableCell>{item?.grade_nilai ?? '-'}</TableCell>
                                                    <TableCell>{item?.bobot_nilai ?? '-'}</TableCell>
                                                    <TableCell>{item?.nilai_akhir ?? '-'}</TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    ) : (
                                        <TableBody>
                                            <TableRow>
                                                <TableCell colSpan={7} className="text-center">
                                                    Tidak ada data
                                                </TableCell>
                                            </TableRow>
                                        </TableBody>
                                    )}
                                    <TableFooter>
                                        <TableRow>
                                            <TableCell colSpan={6} className="text-right font-semibold">
                                                Total
                                            </TableCell>
                                            <TableCell className="font-semibold">80</TableCell>
                                        </TableRow>
                                    </TableFooter>
                                </Table>
                            </TableCard>
                        </CardContent>
                    </Card>
                </Fragment>
            )}
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
