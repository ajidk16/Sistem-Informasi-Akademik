import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { JadwalMengajar } from '@/types/prodi/presensi-mengajar-dosen';
import { Krs } from '@/types/trx/krs';
import { getHariTanggal } from '@/utils';
import { Head, usePage } from '@inertiajs/react';
import { ArrowLeft, Clock, QrCode } from 'lucide-react';
import { useState } from 'react';
import CameraModal from './camera-modal';
import { useModalStore } from './store';
import TokenModal from './token-modal';

export type TypeProps = {
    jadwal_mengajar: JadwalMengajar[];
    id: number;
    krs: Krs;
};

const Index = () => {
    const { jadwal_mengajar, krs } = usePage<TypeProps>().props;
    const [open, setOpen] = useState(false);
    const { openModal } = useModalStore();

    const handleChange = (item: JadwalMengajar) => {
        openModal('token', item);
    };

    return (
        <div>
            <Head title="Presensi/Kehadiran Mahasiswa" />
            <Header title="Presensi/Kehadiran Mahasiswa">
                <Button variant="outline" onClick={() => history.back()}>
                    <ArrowLeft size={16} /> Kembali
                </Button>
            </Header>

            <Card>
                <CardHeader>
                    <CardTitle>
                        Presensi MK : {krs?.jadwal?.mk_kode} - {krs?.jadwal?.nama}
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div
                        className="flex w-20 cursor-pointer flex-col items-center justify-start gap-1 rounded-sm bg-green-600 p-2 text-white"
                        onClick={() => setOpen(true)}
                    >
                        <QrCode size={40} />
                        <span className="text-xs">Scan QR</span>
                    </div>

                    <TableFilter withFilterPage={true} currentPage={1} perPage={10} placeholder="Cari matakuliah..." url="" />
                    <TableCard className="mt-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>#</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Tanggal</TableHead>
                                    <TableHead>Jam</TableHead>
                                    <TableHead>Dosen Pemberi Kuliah</TableHead>
                                    <TableHead>Materi</TableHead>
                                    <TableHead>Isi Kehadiram</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {jadwal_mengajar?.length > 0 ? (
                                    jadwal_mengajar?.map((item, index) => (
                                        <TableRow key={item?.id}>
                                            <TableCell>{index + 1}</TableCell>
                                            <TableCell>
                                                {/* <Badge variant="yellow">Belum Set</Badge> */}
                                                {item?.presensi_mahasiswa?.jenis_presensi?.nama}
                                            </TableCell>
                                            <TableCell>{getHariTanggal(item?.tanggal)}</TableCell>
                                            <TableCell>
                                                {item?.jam_mulai} - {item?.jam_selesai}
                                            </TableCell>
                                            <TableCell>{item?.dosen?.name}</TableCell>
                                            <TableCell>{item?.catatan}</TableCell>
                                            <TableCell>
                                                <Button variant="yellow" onClick={() => handleChange(item)}>
                                                    <Clock size={16} />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={7} className="text-center">
                                            Tidak ada data
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableCard>
                </CardContent>
            </Card>
            <CameraModal open={open} onOpenChange={() => setOpen(false)} />
            <TokenModal />
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
