import { Header } from '@/components/header';
import { InfoItem } from '@/components/shared/info-item';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card';
import { Table, TableBody, TableCard, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { User } from '@/types';
import { JadwalMengajar, MengajarDosen } from '@/types/prodi/presensi-mengajar-dosen';
import { formatDateIndonesian, getNamaHari } from '@/utils';
import { Head, router, usePage } from '@inertiajs/react';
import axios from 'axios';
import { Calendar, Edit, Plus, QrCode, RefreshCcw } from 'lucide-react';
import React, { useState } from 'react';
import { toast } from 'sonner';
import AddModal from './add-modal';
import QRCodeModal from './qrcode-modal';

export type PropDatabase = {
    mengajar_dosen: MengajarDosen;
    dosen: User[];
    jadwal_mengajar: JadwalMengajar[];
    flash: { message: string };
    id: string;
    user: User;
};

const EditNama = () => {
    const { mengajar_dosen, jadwal_mengajar } = usePage<PropDatabase>().props;

    const [open, setOpen] = useState(false);
    const [qrcode, setQrcode] = useState(false);
    const [qrUrl, setqrUrl] = useState('');
    const [editing, setEditing] = useState<JadwalMengajar>();
    const [data, setData] = useState<JadwalMengajar>();
    const [type, setType] = useState('');

    const onDaftarHadir = (item: JadwalMengajar) => {
        router.get(route('dosen.presensi-kegiatan-mengajar.daftar-hadir', { id: mengajar_dosen.uuid, id_daftar_hadir: item?.uuid }));
    };

    const onHandleOpenQrCode = async (item: JadwalMengajar) => {
        setData(item);

        try {
            const response = await axios.put(route('prodi.presensi-mengajar-dosen.update-qrcode', item?.id));

            const qrEndpoint = route('qrcode.generate');
            const params = new URLSearchParams({
                text: `presensi/mahasiswa?jadwal_mengajar_id=${item.id}&qrcode=${response.data.qrcode}`,
                size: '256',
                format: 'png',
                error_correction: 'Q',
                with_logo: 'false',
            });

            const url = `${qrEndpoint}?${params.toString()}`;
            setqrUrl(url);

            setQrcode(true);
        } catch (error) {
            console.error('Error generating QR code:', error);
            toast.error('Gagal membuat QR code');
        }
    };

    const onHandleRefresh = (item: JadwalMengajar) => {
        const options = {
            onSuccess: () => {
                toast.success('berhasil update token');
            },
            preserveScroll: true,
        };

        const payload = {
            pertemuan: item?.pertemuan,
            tanggal: item?.tanggal,
            jam_mulai: item?.jam_mulai,
            jam_selesai: item?.jam_selesai,
            status_kelompok: item?.status_kelompok,
            dosen_id: item?.dosen_id,
            catatan: item?.catatan,
            bentuk_kegiatan: item?.bentuk_kegiatan,
            jadwal_kuliah_id: mengajar_dosen.id,
            tahun_akademik_id: mengajar_dosen.tahun_akademik_id,
        };

        console.log('isi item:', item);

        router.put(route('dosen.presensi-kegiatan-mengajar.update', item?.id), payload, options);
    };

    const handleEdit = (item: JadwalMengajar) => {
        setOpen(true);
        setEditing(item);
        setType('edit');
    };

    const handleCloseModal = () => {
        setOpen(false);
    };

    const handleCloseQrCode = async () => {
        await axios.put(route('prodi.presensi-mengajar-dosen.remove-qrcode', data?.id)).then((response) => {
            console.log('penasaran', response.data);
        });

        setQrcode(false);
        setqrUrl('');
        setEditing(undefined);
    };

    return (
        <div className="bg-background">
            <Head title="Presensi Mengajar Dosen" />
            <div className="w-full">
                <Header title="Presensi Mengajar Dosen" subtitle="Gunakan untuk mencetak kartu ujian akhir semester">
                    <Button variant="outline" onClick={() => setOpen(true)} className="mb-4">
                        <Plus size={16} />
                        Tambah Kehadiran
                    </Button>
                </Header>
                <Card className="m-4">
                    <CardHeader>
                        <CardTitle>Daftar Hadir Mahasiswa</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <InfoItem label="Tahun Akademik" value={mengajar_dosen.tahun_akademik.tahun} />
                            <InfoItem label="Program Studi" value={mengajar_dosen.prodi.nama_prodi} />
                            <InfoItem label="Mata Kuliah" value={mengajar_dosen.matakuliah.singkatan} />
                            <InfoItem label="Dosen" value={mengajar_dosen?.dosen?.name} subvalue={'M.M.'} />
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
                                        <TableHead>Token</TableHead>
                                        <TableHead>Tanggal</TableHead>
                                        <TableHead>Jam</TableHead>
                                        <TableHead>Dosen Pemberi Kuliah</TableHead>
                                        <TableHead>Materi Pertemuan</TableHead>
                                        <TableHead>Set Kehadiran</TableHead>
                                        <TableHead>Opsi</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {jadwal_mengajar?.length > 0 ? (
                                        jadwal_mengajar?.map((item, idx) => (
                                            <TableRow key={item?.id}>
                                                <TableCell className="w-8">{idx + 1}</TableCell>
                                                <TableCell>
                                                    <HoverCard>
                                                        <HoverCardTrigger asChild>
                                                            <span className="cursor-pointer font-medium underline decoration-dotted">
                                                                {item?.token ? item?.token : 'N/A'}
                                                            </span>
                                                        </HoverCardTrigger>
                                                        <HoverCardContent className="w-80">
                                                            <div className="grid gap-4">
                                                                <div className="space-y-2">
                                                                    <h4 className="leading-none font-medium">Detail Token</h4>
                                                                    <p className="text-sm text-muted-foreground">
                                                                        Informasi lengkap mengenai token jadwal mengajar.
                                                                    </p>
                                                                </div>
                                                                <div className="grid gap-2">
                                                                    <div className="grid grid-cols-3 items-center gap-4">
                                                                        <span className="text-sm font-medium">Token</span>
                                                                        <code className="col-span-2 rounded-md bg-muted p-2 text-xs break-all">
                                                                            {item?.token || 'Tidak tersedia'}
                                                                        </code>
                                                                    </div>
                                                                    <Button
                                                                        variant="outline"
                                                                        size="sm"
                                                                        onClick={() => navigator.clipboard.writeText(item?.token ?? '')}
                                                                        disabled={!item?.token}
                                                                    >
                                                                        Salin Token
                                                                    </Button>
                                                                </div>
                                                            </div>
                                                        </HoverCardContent>
                                                    </HoverCard>
                                                </TableCell>
                                                <TableCell>
                                                    <InfoItem
                                                        value={getNamaHari(item?.tanggal ?? '')}
                                                        subvalue={formatDateIndonesian(item?.tanggal ?? '')}
                                                    />
                                                </TableCell>
                                                <TableCell>
                                                    {item?.jam_mulai} - {item?.jam_selesai}
                                                </TableCell>
                                                <TableCell>{item?.dosen?.name}</TableCell>
                                                <TableCell>{item?.catatan}</TableCell>
                                                <TableCell>
                                                    <div className="flex flex-col items-end justify-end gap-1">
                                                        <div className="flex items-center justify-end gap-1">
                                                            <Badge variant="green">H/S/I : 22</Badge>
                                                            <Badge variant="destructive">M:2</Badge>
                                                        </div>
                                                        <div>
                                                            <Button onClick={() => onDaftarHadir(item)}>
                                                                <Calendar size={16} /> Set Daftar Hadir
                                                            </Button>
                                                        </div>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-center justify-center gap-1">
                                                        <Button variant="destructive" size="icon" onClick={() => onHandleRefresh(item)}>
                                                            <RefreshCcw size={16} />
                                                        </Button>
                                                        <Button variant="cyan" size="icon" onClick={() => onHandleOpenQrCode(item)}>
                                                            <QrCode size={16} />
                                                        </Button>
                                                        <Button variant="cyan" size="icon" onClick={() => handleEdit(item)}>
                                                            <Edit size={16} />
                                                        </Button>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={8} className="text-center">
                                                <p className="text-sm text-muted-foreground">Tidak ada data</p>
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </TableCard>
                    </CardContent>
                </Card>
            </div>
            <AddModal open={open} onOpenChange={handleCloseModal} editing={editing} type={type} />
            <QRCodeModal open={qrcode} onOpenChange={handleCloseQrCode} editing={qrUrl || undefined} />
        </div>
    );
};

export default EditNama;

EditNama.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
