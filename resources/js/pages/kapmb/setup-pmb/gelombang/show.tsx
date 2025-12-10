import React from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Edit, Calendar, FileText, Hash, Users } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import KapmbTabs from '@/components/kapmb/tabs';
import { GelombangPmbDto } from '@/types/kapmb/gelombang';
import { PageProps } from '@/types';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

interface ShowProps extends PageProps {
    title: string;
    description: string;
    gelombang: GelombangPmbDto;
}

const Show = () => {
    const { gelombang } = usePage<ShowProps>().props;

    const goBack = () => {
        router.get(route('kapmb.setup-pmb.gelombang.index'));
    };

    const goEdit = () => {
        router.get(route('kapmb.setup-pmb.gelombang.edit', gelombang.id));
    };

    // Helper function to format date for display
    const formatDate = (dateString: string) => {
        try {
            const date = new Date(dateString);
            return format(date, 'dd MMMM yyyy', { locale: id });
        } catch {
            return 'Format tanggal tidak valid';
        }
    };

    const formatDateTime = (dateString: string) => {
        try {
            const date = new Date(dateString);
            return format(date, 'dd MMMM yyyy HH:mm', { locale: id });
        } catch {
            return 'Format tanggal tidak valid';
        }
    };

    return (
        <>
            <Head title={`Detail Gelombang PMB - ${gelombang.nama}`} />
            <div className="bg-background">
                <KapmbTabs>
                    <div className="space-y-6">
                        {/* Header */}
                        <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
                            <div className="space-y-1">
                                <h2 className="text-2xl font-bold tracking-tight">Detail Gelombang PMB</h2>
                                <p className="text-sm text-muted-foreground">
                                    Lihat detail lengkap gelombang penerimaan mahasiswa baru
                                </p>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Button
                                    variant="outline"
                                    onClick={goEdit}
                                    className="self-start sm:self-auto"
                                >
                                    <Edit className="mr-2 h-4 w-4" />
                                    Edit
                                </Button>
                                <Button
                                    variant="outline"
                                    onClick={goBack}
                                    className="self-start sm:self-auto"
                                >
                                    <ArrowLeft className="mr-2 h-4 w-4" />
                                    Kembali
                                </Button>
                            </div>
                        </div>

                        {/* Basic Information */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center">
                                    <Hash className="mr-2 h-5 w-5" />
                                    Informasi Dasar
                                </CardTitle>
                                <CardDescription>
                                    Informasi umum gelombang PMB
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-muted-foreground">Kode Gelombang</label>
                                        <p className="font-semibold text-primary">{gelombang.kode}</p>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-muted-foreground">Nama Gelombang</label>
                                        <p className="font-medium">{gelombang.nama}</p>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-muted-foreground">Urutan</label>
                                        <div>
                                            <Badge variant="secondary" className="font-medium">
                                                {gelombang.urutan}
                                            </Badge>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-muted-foreground">Tahun</label>
                                        <p className="font-medium">{gelombang.tahun}</p>
                                    </div>
                                    <div className="space-y-2 md:col-span-2 lg:col-span-1">
                                        <label className="text-sm font-medium text-muted-foreground">Status</label>
                                        <div>
                                            <Badge 
                                                variant={gelombang.status ? 'default' : 'secondary'}
                                                className={`font-medium ${
                                                    gelombang.status 
                                                        ? 'bg-green-500 hover:bg-green-600 text-white' 
                                                        : 'bg-gray-100 text-gray-700'
                                                }`}
                                            >
                                                {gelombang.status ? 'Aktif' : 'Nonaktif'}
                                            </Badge>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Format Penomoran */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center">
                                    <FileText className="mr-2 h-5 w-5" />
                                    Format Penomoran
                                </CardTitle>
                                <CardDescription>
                                    Format penomoran untuk berbagai dokumen
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-muted-foreground">Format No. SK</label>
                                            <p className="font-mono text-sm bg-muted p-2 rounded">{gelombang.format_no_sk}</p>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-muted-foreground">Format No. Aplikan</label>
                                            <p className="font-mono text-sm bg-muted p-2 rounded">{gelombang.format_no_aplikan}</p>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-muted-foreground">Digit No. Aplikan</label>
                                            <p className="font-semibold">{gelombang.digit_no_aplikan} digit</p>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-muted-foreground">Format No. Pendaftaran</label>
                                            <p className="font-mono text-sm bg-muted p-2 rounded">{gelombang.format_no_pendaftaran}</p>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-muted-foreground">Digit No. Pendaftaran</label>
                                            <p className="font-semibold">{gelombang.digit_no_pendaftaran} digit</p>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Jadwal Kegiatan */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center">
                                    <Calendar className="mr-2 h-5 w-5" />
                                    Jadwal Kegiatan
                                </CardTitle>
                                <CardDescription>
                                    Jadwal lengkap untuk setiap tahapan kegiatan PMB
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                {/* Periode Utama */}
                                <div className="space-y-4">
                                    <h4 className="font-semibold text-lg">Periode Utama</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-muted-foreground">Tanggal Mulai</label>
                                            <p className="font-medium">{formatDate(gelombang.tgl_mulai)}</p>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-muted-foreground">Tanggal Selesai</label>
                                            <p className="font-medium">{formatDate(gelombang.tgl_selesai)}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* USM */}
                                <div className="space-y-4">
                                    <h4 className="font-semibold text-lg">Ujian Saringan Masuk (USM)</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-muted-foreground">Tanggal Mulai USM</label>
                                            <p className="font-medium">{formatDate(gelombang.tgl_mulai_usm)}</p>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-muted-foreground">Tanggal Selesai USM</label>
                                            <p className="font-medium">{formatDate(gelombang.tgl_selesai_usm)}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Wawancara */}
                                <div className="space-y-4">
                                    <h4 className="font-semibold text-lg">Wawancara</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-muted-foreground">Tanggal Mulai Wawancara</label>
                                            <p className="font-medium">{formatDate(gelombang.tgl_mulai_wawancara)}</p>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-muted-foreground">Tanggal Selesai Wawancara</label>
                                            <p className="font-medium">{formatDate(gelombang.tgl_selesai_wawancara)}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Registrasi Ulang */}
                                <div className="space-y-4">
                                    <h4 className="font-semibold text-lg">Registrasi Ulang</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-muted-foreground">Tanggal Mulai Registrasi Ulang</label>
                                            <p className="font-medium">{formatDate(gelombang.tgl_mulai_registrasi_ulang)}</p>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-muted-foreground">Tanggal Selesai Registrasi Ulang</label>
                                            <p className="font-medium">{formatDate(gelombang.tgl_selesai_registrasi_ulang)}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Kegiatan Akademik */}
                                <div className="space-y-4">
                                    <h4 className="font-semibold text-lg">Kegiatan Akademik</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-muted-foreground">Tanggal Pra PKK</label>
                                            <p className="font-medium">{formatDate(gelombang.tgl_pra_pkk)}</p>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-muted-foreground">Tanggal KRS</label>
                                            <p className="font-medium">{formatDate(gelombang.tgl_krs)}</p>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-muted-foreground">Tanggal Bimbingan Akademik</label>
                                            <p className="font-medium">{formatDate(gelombang.tgl_bimbingan_akademik)}</p>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-muted-foreground">Tanggal Perkuliahan</label>
                                            <p className="font-medium">{formatDate(gelombang.tgl_perkuliahan)}</p>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Materi SK */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center">
                                    <FileText className="mr-2 h-5 w-5" />
                                    Materi Surat Keputusan
                                </CardTitle>
                                <CardDescription>
                                    Materi untuk surat keputusan gelombang PMB
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="prose prose-sm max-w-none">
                                    <div className="bg-muted p-4 rounded-lg">
                                        <p className="whitespace-pre-wrap text-sm leading-relaxed">
                                            {gelombang.materi_sk}
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* System Information */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center">
                                    <Users className="mr-2 h-5 w-5" />
                                    Informasi Sistem
                                </CardTitle>
                                <CardDescription>
                                    Informasi audit dan pencatatan sistem
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-muted-foreground">Dibuat Oleh</label>
                                        <p className="font-medium">User ID: {gelombang.created_by}</p>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-muted-foreground">Dibuat Pada</label>
                                        <p className="font-medium">{formatDateTime(gelombang.created_at)}</p>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-muted-foreground">Diperbarui Oleh</label>
                                        <p className="font-medium">User ID: {gelombang.updated_by}</p>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-muted-foreground">Diperbarui Pada</label>
                                        <p className="font-medium">{formatDateTime(gelombang.updated_at)}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </KapmbTabs>
            </div>
        </>
    );
};

export default Show;

Show.layout = (page: React.ReactNode) => <AppLayout children={page} />;
