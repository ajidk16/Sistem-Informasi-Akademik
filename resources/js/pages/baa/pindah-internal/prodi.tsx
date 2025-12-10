'use client';

import { Header } from '@/components/header';
import { ComboboxField } from '@/components/shared/combobox-field';
import { SelectOption } from '@/components/shared/filter-select-input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import AppLayout from '@/layouts/app-layout';
import { Head, usePage, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Prodi } from '@/types/master-data/prodi';
import { Fakultas } from '@/types/master-data/fakultas';
import { Kampus } from '@/types/master-data/kampus';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { StatusMahasiswa } from '@/types/master-data/referensi/status-mahasiswa';
import { AlertTriangle } from 'lucide-react';
import React, { useState } from 'react';
import { toast } from 'sonner';
import { Program } from '@/types/master-data/program';
import { Mahasiswa } from '@/types/mahasiswa/mahasiswa';



interface PindahProdiFormData {
    program_studi_tujuan: string;
    program_pendidikan_tujuan: string;
    catatan: string;
}

interface IndexProps extends PageProps {
    mahasiswa: Mahasiswa;
    setup_prodi: Prodi[];
    setup_fakultas: Fakultas[];
    setup_kampus: Kampus[];
    setup_tahun_akademik: TahunAkademik[];
    setup_status_mahasiswa: StatusMahasiswa[];
    program:Program[];
}

const PindahProdi = () => {
    const { mahasiswa, setup_prodi, program } = usePage<IndexProps>().props;

    const [formData, setFormData] = useState<PindahProdiFormData>({
        program_studi_tujuan: '',
        program_pendidikan_tujuan: '',
        catatan: ''
    });

    const [isProcessing, setIsProcessing] = useState(false);

    const handleInputChange = (field: keyof PindahProdiFormData, value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleProsesPindah = async () => {
        if (!formData.program_studi_tujuan || !formData.program_pendidikan_tujuan) {
            toast.error('Mohon lengkapi semua field yang diperlukan');
            return;
        }

        setIsProcessing(true);
        try {
            toast.loading('Memproses pindah prodi...', { id: 'proses-pindah' });

            // Simulasi API call - replace dengan actual backend call
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Contoh actual implementation:
            // await axios.post(route('baa.pindah-internal.prodi.process'), {
            //     mahasiswa_id: mahasiswa.id,
            //     ...formData
            // });

            toast.success('Berhasil memproses pindah prodi!', { id: 'proses-pindah' });

            // Redirect kembali ke halaman index atau halaman sukses
            router.get(route('baa.pindah-internal.index'));

        } catch (error) {
            toast.error('Gagal memproses pindah prodi', { id: 'proses-pindah' });
            console.error('Error processing pindah prodi:', error);
        } finally {
            setIsProcessing(false);
        }
    };

    const handleBatalPindah = () => {
        router.get(route('baa.pindah-internal.index'));
    };

    const prodiOptions: SelectOption[] = setup_prodi?.map((prodi) => ({
        value: prodi.id.toString(),
        label: prodi.nama_prodi
    })) || [];
     const programOption: SelectOption[] = program?.map((pro) => ({
        value: pro.id.toString(),
        label: pro.nama
    })) || [];

    return (
        <div className="bg-background">
            <Head title="Mahasiswa Pindah Prodi / Program / Kampus / Kelompok" />
            <div className="w-full">
                <Header
                    title="Mahasiswa Pindah Prodi / Program / Kampus / Kelompok"
                    subtitle="Proses pindah mahasiswa ke prodi lain"
                />
            </div>

            <Card className="m-6">
                <CardContent className="p-6">
                    <div className="text-center mb-6">
                        <p className="text-lg">
                            Anda akan memindahkan mahasiswa berikut ini ke <strong>prodi</strong> lain.
                        </p>
                        <p className="text-gray-600">
                            Mohon untuk dicek detailnya sebelum melakukan proses.
                        </p>
                    </div>

                    {/* Detail Mahasiswa */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        <div className="space-y-4">
                            <div className="flex justify-between py-2 border-b">
                                <span className="font-medium text-gray-600">NIM/NPM:</span>
                                <span className="font-semibold">{mahasiswa?.nim || '-'}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b">
                                <span className="font-medium text-gray-600">Program Studi:</span>
                                <span className="font-semibold">
                                    {mahasiswa?.prodi.nama_prodi || '-'}
                                    <span className="text-sm text-gray-500 ml-1">
                                        {mahasiswa?.program.nama || '-'}
                                    </span>
                                </span>
                            </div>
                            <div className="flex justify-between py-2 border-b">
                                <span className="font-medium text-gray-600">Total MK:</span>
                                <span className="font-semibold">
                                    0 MK, Total SKS: 151, Semester: -
                                </span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between py-2 border-b">
                                <span className="font-medium text-gray-600">Nama Mhsw:</span>
                                <span className="font-semibold">{mahasiswa?.nama || '-'}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b">
                                <span className="font-medium text-gray-600">Penasehat Akd:</span>
                                <span className="font-semibold">
                                   -
                                    <span className="text-sm text-gray-500 ml-1">
                                      -
                                    </span>
                                </span>
                            </div>
                            <div className="flex justify-between py-2 border-b">
                                <span className="font-medium text-gray-600">Status Mhsw:</span>
                                <span className="font-semibold">
                                    {mahasiswa?.status_mahasiswa.nama || '-'}
                                    <span className="text-sm text-gray-500 ml-1">
                                        - {mahasiswa.status_awal.nama || '-'}
                                    </span>
                                </span>
                            </div>
                        </div>
                    </div>

                    <Separator className="my-6" />

                    {/* Form Pindah Ke Prodi */}
                    <div className="space-y-6">
                        <h3 className="text-lg font-semibold">Pindah Ke Prodi:</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Program Studi:
                                </label>
                                <ComboboxField
                                    placeholder="Pilih Program Studi Tujuan"
                                    options={prodiOptions}
                                    value={formData.program_studi_tujuan}
                                    onChange={(value) => handleInputChange('program_studi_tujuan', value)}
                                    searchPlaceholder="Cari program studi..."
                                    emptyMessage="Program studi tidak ditemukan"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Program Pendidikan:
                                </label>
                                <ComboboxField
                                    placeholder="Pilih Program Pendidikan"
                                    options={programOption}
                                    value={formData.program_pendidikan_tujuan}
                                    onChange={(value) => handleInputChange('program_pendidikan_tujuan', value)}
                                    searchPlaceholder="Cari program pendidikan..."
                                    emptyMessage="Program pendidikan tidak ditemukan"
                                />
                            </div>
                        </div>

                        {/* Catatan */}
                        <div className="space-y-4">
                            <h4 className="font-semibold">Catatan:</h4>
                            <Alert>
                                <AlertTriangle className="h-4 w-4" />
                                <AlertDescription>
                                    <ol className="list-decimal list-inside space-y-2">
                                        <li>Status mahasiswa akan diset sebagai <strong>Keluar jika bukan Lulus</strong>.</li>
                                        <li>Mahasiswa akan dibuatkan NIM/NPM baru di prodi/program baru.</li>
                                        <li>Status mahasiswa di data baru/lulusan dari Internal diset sebagai 'Alih Jenjang jika dalam satu Prodi dan Lintas Jalur untuk berbeda Prodi'.</li>
                                        <li>Setelah itu lakukan Konversi MK.</li>
                                    </ol>
                                </AlertDescription>
                            </Alert>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-4 pt-6">
                            <Button
                                onClick={handleProsesPindah}
                                disabled={isProcessing}
                                className="bg-blue-600 hover:bg-blue-700"
                            >
                                {isProcessing ? 'Memproses...' : 'Proses Pindah Prodi'}
                            </Button>
                            <Button
                                variant="outline"
                                onClick={handleBatalPindah}
                                disabled={isProcessing}
                            >
                                Batal Pindah
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default PindahProdi;

PindahProdi.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
