import { Header } from '@/components/header';
import { ComboboxField } from '@/components/shared/combobox-field';
import { FilterSelectInput } from '@/components/shared/filter-select-input';
import { InfoItem } from '@/components/shared/info-item';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCard, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { JadwalKuliah } from '@/types/prodi/jadwal-kuliah';
import { JadwalMengajar, JenisPresensi } from '@/types/prodi/presensi-mengajar-dosen';
import { Krs } from '@/types/trx/krs';
import { getHariTanggal } from '@/utils';
import { Head, router, usePage } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import React, { useState } from 'react';
import { toast } from 'sonner';

type DaftarHadirProps = {
    data_krs: {
        data: Krs[];
    };
    jenis_presensi: JenisPresensi[];
    detail_jadwal_kuliah: JadwalKuliah;
    detail_jadwal_mengajar: JadwalMengajar;
};

const jamSekarang = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }); // Format HH:mm

const DaftaHadir = () => {
    const { jenis_presensi, data_krs, detail_jadwal_kuliah, detail_jadwal_mengajar } = usePage<DaftarHadirProps>().props;
    const [jenisPresensi, setJenisPresensi] = useState<string>();

    const handleStatus = (item: Krs, value: string) => {
        const payload = {
            krs_id: item?.id,
            mahasiswa_id: item?.mahasiswa_id,
            jadwal_kuliah_id: detail_jadwal_kuliah.id,
            jadwal_mengajar_id: detail_jadwal_mengajar.id,
            jenis_presensi_id: value,
            tanggal: new Date().toISOString().split('T')[0],
            jam: jamSekarang,
            qrcode: false,
        };

        router.post(
            route('prodi.presensi-mengajar-dosen.edit.daftar-hadir.update', { id: detail_jadwal_kuliah.uuid, id_daftar_hadir: item?.id }),
            payload,
            {
                preserveState: true,
                preserveScroll: true,
                only: ['data_krs'],
                onSuccess: () => {
                    toast.success(`Data ${item?.mahasiswa?.nim} berhasil diupdate`);
                },
                onError: (errors) => {
                    toast.error(`Gagal update data ${item?.mahasiswa?.nim} ${errors}`);
                },
            },
        );
    };

    const handleAllStatus = (value: string) => {
        setJenisPresensi(value);
    };

    const handleSetAllStatus = () => {
        if (!jenisPresensi) {
            toast.error('Tidak ada data yang akan diupdate');
            return;
        }

        const payload = {
            jadwal_kuliah_id: detail_jadwal_kuliah.id,
            jadwal_mengajar_id: detail_jadwal_mengajar.id,
            jenis_presensi_id: jenisPresensi,
            tanggal: new Date().toISOString().split('T')[0],
            jam: jamSekarang,
        };

        router.post(
            route('prodi.presensi-mengajar-dosen.edit.daftar-hadir.bulk-update', { id: detail_jadwal_kuliah.uuid, id_daftar_hadir: 3 }),
            payload,
            {
                preserveState: true,
                preserveScroll: true,
                only: ['data_krs'],
                onSuccess: () => {
                    toast.success(`Data berhasil diupdate`);
                },
                onError: (errors) => {
                    toast.error(`Gagal update data ${errors}`);
                },
            },
        );
    };

    return (
        <div className="bg-background">
            <Head title="Presensi Mengajar Dosen" />
            <div className="w-full">
                <Header title="Presensi Mengajar Dosen" subtitle="Gunakan untuk mencetak kartu ujian akhir semester">
                    <Button variant="outline" onClick={() => history.back()} className="mb-4">
                        <ArrowLeft size={16} />
                        Kembali ke
                    </Button>
                </Header>
                <Card className="m-4">
                    <CardHeader>
                        <CardTitle>Daftar Hadir Mahasiswa</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <InfoItem label="Mata Kuliah" value={`${detail_jadwal_kuliah?.mk_kode} - ${detail_jadwal_kuliah?.nama}`} />
                            <InfoItem label="Dosen" value={detail_jadwal_mengajar?.dosen?.name} subvalue={'M.M.'} />
                            <InfoItem
                                label="Pertemuan"
                                value={`#${detail_jadwal_mengajar?.pertemuan} -> ${getHariTanggal(detail_jadwal_mengajar?.tanggal)}`}
                            />
                            <InfoItem label="Jam" value={`${detail_jadwal_mengajar?.jam_mulai} - ${detail_jadwal_mengajar?.jam_selesai}`} />
                        </div>
                    </CardContent>
                </Card>
                <Card className="m-4">
                    <CardContent>
                        <Label>Set Semua ke:</Label>

                        <FilterSelectInput
                            className="my-3 w-1/3"
                            placeholder="Pilih Status"
                            value={jenisPresensi}
                            options={jenis_presensi.map((jenis) => ({
                                value: jenis.id.toString(),
                                label: jenis.nama,
                            }))}
                            onChange={(value) => handleAllStatus(value)}
                        />

                        <div className="flex gap-2">
                            <Button onClick={handleSetAllStatus}>Set Status</Button>
                            {/* <Button variant="secondary">Refresh</Button> */}
                        </div>
                    </CardContent>
                </Card>
                <Card className="m-4">
                    <CardHeader>
                        <CardTitle>Informasi Tambahan</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <TableCard className="mt-6">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-8">#</TableHead>
                                        <TableHead className="w-1/3">NIM</TableHead>
                                        <TableHead className="w-1/3">Nama</TableHead>
                                        <TableHead className="w-1/3">Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {data_krs?.data?.length > 0 ? (
                                        data_krs?.data?.map((item, idx) => (
                                            <TableRow key={item?.id}>
                                                <TableCell className="w-8">{idx + 1}</TableCell>
                                                <TableCell>{item?.mahasiswa?.nim}</TableCell>
                                                <TableCell>{item?.mahasiswa?.nama}</TableCell>
                                                <TableCell className="w-20">
                                                    <ComboboxField
                                                        placeholder="Pilih Status"
                                                        value={item?.jenis_presensi_id?.toString() || ''}
                                                        options={jenis_presensi.map((jenis) => ({
                                                            value: jenis.id.toString(),
                                                            label: jenis.nama,
                                                        }))}
                                                        onChange={(value) => handleStatus(item, value)}
                                                    />
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={4} className="text-center">
                                                Tidak ada data
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </TableCard>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default DaftaHadir;

DaftaHadir.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
