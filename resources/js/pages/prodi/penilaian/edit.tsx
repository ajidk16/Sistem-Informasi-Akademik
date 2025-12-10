import { Header } from '@/components/header';
import { InfoItem } from '@/components/shared/info-item';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AppLayout from '@/layouts/app-layout';
import { JadwalKuliah } from '@/types/prodi/jadwal-kuliah';
import { Krs } from '@/types/trx/krs';
import { getHariTanggal } from '@/utils';
import { Head, usePage } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import React from 'react';
import { toast } from 'sonner';
import BobotPenilaian from './nilai/bobot-penilaian';
import NilaiMahasiswa from './nilai/nilai-mahasiswa';

export type TypeData = {
    detail_jadwal_kuliah: JadwalKuliah;
    data_krs: {
        data: Krs[];
    };
};

function ProtectedTabsTrigger({ value, children, canAccess }: { value: string; children: React.ReactNode; canAccess: boolean }) {
    if (!canAccess) {
        return (
            <button
                type="button"
                onClick={() => toast.error('Bobot penilaian harus 100% untuk dapat mengisi nilai mahasiswa')}
                className="cursor-not-allowed font-medium transition-all duration-200 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=inactive]:text-gray-600 dark:data-[state=inactive]:text-gray-400"
            >
                {children}
            </button>
        );
    }

    return (
        <TabsTrigger
            value={value}
            className="font-medium transition-all duration-200 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=inactive]:text-gray-600 dark:data-[state=inactive]:text-gray-400"
        >
            {children}
        </TabsTrigger>
    );
}

const Edit = () => {
    const { detail_jadwal_kuliah } = usePage<TypeData>().props;

    const listFilter = [
        { label: 'Tahun Akademik', value: '2022/2023' },
        { label: 'Program Studi', value: `${detail_jadwal_kuliah?.mk_kode} - ${detail_jadwal_kuliah?.nama}` },
        { label: 'Mata Kuliah', value: `${detail_jadwal_kuliah?.mk_kode} - ${detail_jadwal_kuliah?.nama}` },
        { label: 'Dosen', value: `${detail_jadwal_kuliah?.dosen?.name}` },
        { label: 'SKS', value: `${detail_jadwal_kuliah?.sks}` },
        { label: 'Kelas', value: <InfoItem value={`${detail_jadwal_kuliah?.kelas?.nama}`} subvalue={detail_jadwal_kuliah?.program?.kode} /> },
        { label: 'Jadwal Kuliah', value: getHariTanggal(detail_jadwal_kuliah?.tanggal_mulai) },
        { label: 'Jadwal Ujian', value: getHariTanggal(detail_jadwal_kuliah?.tanggal_uas_mulai) },
    ];

    return (
        <div className="min-h-screen bg-gray-50/50 dark:bg-gray-900/50">
            <Head title="Penilaian" />

            <div className="border-b border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
                <div className="mx-auto max-w-7xl">
                    <Header title="Penilaian">
                        <Button variant="outline" onClick={() => history.back()} className="gap-2 hover:bg-gray-50 dark:hover:bg-gray-700">
                            <ArrowLeft size={16} />
                            Kembali
                        </Button>
                    </Header>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 py-6">
                <Card className="mb-6 border-0 bg-white shadow-sm dark:bg-gray-800">
                    <CardHeader className="pb-4">
                        <CardTitle className="text-xl font-semibold text-gray-900 dark:text-gray-100">Informasi Mata Kuliah</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                            {listFilter.map((item) => (
                                <div className="space-y-1" key={item.label}>
                                    <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">{item.label}</Label>
                                    <div className="rounded-md bg-gray-50 px-3 py-2 text-base font-semibold text-gray-900 dark:bg-gray-700 dark:text-gray-100">
                                        {item.value}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Tabs Section */}
                <Tabs defaultValue="nilai-mahasiswa" className="space-y-6">
                    <div className="rounded-lg border border-gray-200 bg-white p-1 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                        <TabsList className="grid w-full grid-cols-2 gap-1 bg-transparent">
                            <TabsTrigger
                                value="bobot-penilaian"
                                className="font-medium transition-all duration-200 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=inactive]:text-gray-600 dark:data-[state=inactive]:text-gray-400"
                            >
                                Bobot Penilaian
                            </TabsTrigger>
                            <ProtectedTabsTrigger value="nilai-mahasiswa" canAccess={detail_jadwal_kuliah.total === 100}>
                                Nilai Mahasiswa
                            </ProtectedTabsTrigger>
                        </TabsList>
                    </div>

                    <TabsContent value="bobot-penilaian" className="space-y-4">
                        <BobotPenilaian />
                    </TabsContent>

                    <TabsContent value="nilai-mahasiswa" className="space-y-4">
                        <NilaiMahasiswa />
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
};

export default Edit;

Edit.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
