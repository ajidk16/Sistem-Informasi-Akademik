import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Mahasiswa } from '@/types/mahasiswa/mahasiswa';
import { Presensi } from '@/types/prodi/kegiatan-akademik/presensi';
import { usePage } from '@inertiajs/react';
import axios from 'axios';
import { Printer } from 'lucide-react';
import React from 'react';
import Edit from '..';

type KegiatanProps = {
    mahasiswa: Mahasiswa;
    kegiatan: {
        data: Presensi[];
    };
};

const Index = () => {
    const { kegiatan } = usePage<KegiatanProps>().props;

    const onHandlePrint = async (sertifikat: Presensi) => {
        const data = {
            certificate_number: sertifikat.nomor_sertifikat,
            student_name: sertifikat?.nama,
            student_id: sertifikat?.peserta_id.toString(),
            activity_title: sertifikat?.sebagai,
            role: sertifikat?.sebagai,
            date: sertifikat?.kegiatan?.tanggal,
            template_file: 'default_template.pdf',
            academic_year: sertifikat?.kegiatan?.tahun_akademik?.tahun,
            path: 'app/public/' + sertifikat?.kegiatan?.file_2,
        };

        const response = await axios.post('/certificate/preview', data, {
            responseType: 'blob',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') ?? '',
            },
        });

        if (response.status === 200) {
            const blob = response.data;
            const url = window.URL.createObjectURL(blob);
            window.open(url, '_blank');
            window.URL.revokeObjectURL(url);
        } else {
            console.error('Failed to preview certificate');
        }
    };

    return (
        <div>
            <Edit />

            <Card className="m-4">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle className="flex items-center gap-2 text-xl font-semibold text-gray-800">Data Kegiatan Mahasiswa</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6">
                    <TableFilter
                        withFilterPage={true}
                        currentPage={1}
                        perPage={10}
                        url={route('master-data.mahasiswa.kegiatan', { id: 1 })}
                        placeholder="Cari kegiatan..."
                    />
                    <TableCard>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Tahun Akademik</TableHead>
                                    <TableHead>Jenis Aktivitas</TableHead>
                                    <TableHead>Nama Aktivitas</TableHead>
                                    <TableHead>Sertifikat</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {kegiatan.data.length > 0 ? (
                                    kegiatan.data.map((item) => (
                                        <TableRow key={item.id}>
                                            <TableCell>{item?.kegiatan?.tahun_akademik?.tahun}</TableCell>
                                            <TableCell>{item?.kegiatan?.kode_kegiatan}</TableCell>
                                            <TableCell>{item?.kegiatan?.jenis_aktivitas?.nama}</TableCell>
                                            <TableCell>
                                                <Button variant="outline" onClick={() => onHandlePrint(item)}>
                                                    <Printer size={16} /> Download
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={4} className="text-center">
                                            Tidak ada data kegiatan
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

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
