'use client';

import { Header } from '@/components/header';
import { ComboboxField } from '@/components/shared/combobox-field';
import { SelectOption } from '@/components/shared/filter-select-input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import AppLayout from '@/layouts/app-layout';
import { Head, usePage, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Kampus } from '@/types/master-data/kampus';
import { AlertTriangle } from 'lucide-react';
import React, { useState } from 'react';
import { toast } from 'sonner';
import { Mahasiswa } from '@/types/mahasiswa/mahasiswa';

interface PindahKampusFormData {
    kampus_tujuan: string;
    catatan: string;
}

interface IndexProps extends PageProps {
    mahasiswa: Mahasiswa;
    setup_kampus: Kampus[];
}

const PindahKampus = () => {
    const { mahasiswa, setup_kampus } = usePage<IndexProps>().props;

    const [formData, setFormData] = useState<PindahKampusFormData>({
        kampus_tujuan: '',
        catatan: ''
    });

    const [isProcessing, setIsProcessing] = useState(false);

    const handleInputChange = (field: keyof PindahKampusFormData, value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleProsesPindah = async () => {
        if (!formData.kampus_tujuan) {
            toast.error('Mohon pilih kampus tujuan');
            return;
        }

        setIsProcessing(true);
        try {
            toast.loading('Memproses pindah kampus...', { id: 'proses-pindah' });

            // Simulasi API call - replace dengan actual backend call
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Contoh actual implementation:
            // await axios.post(route('baa.pindah-internal.kampus.process'), {
            //     mahasiswa_id: mahasiswa.id,
            //     ...formData
            // });

            toast.info('Mohon Maaf Belum Tersedia!', { id: 'proses-pindah' });

            // Redirect kembali ke halaman index atau halaman sukses
            // router.get(route('baa.pindah-internal.index'));

        } catch (error) {
            toast.error('Gagal memproses pindah kampus', { id: 'proses-pindah' });
            console.error('Error processing pindah kampus:', error);
        } finally {
            setIsProcessing(false);
        }
    };

    const handleBatalPindah = () => {
        const searchParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams();
                            const params = Object.fromEntries(searchParams.entries());

                            router.get(route('baa.pindah-internal.index'), params, {
                                preserveState: true,
                                replace: true,
                            });
    };

    const kampusOptions: SelectOption[] = setup_kampus?.map((kampus) => ({
        value: kampus.id.toString(),
        label: kampus.nama
    })) || [];

    return (
        <div className="bg-background">
            <Head title="Mahasiswa Pindah Kampus" />
            <div className="w-full">
                <Header
                    title="Mahasiswa Pindah Kampus"
                    subtitle="Proses pindah mahasiswa ke kampus lain"
                />
            </div>

            <Card className="m-6">
                <CardContent className="p-6">
                    <div className="text-center mb-6">
                        <p className="text-lg">
                            Anda akan memindahkan mahasiswa berikut ini ke <strong>Kampus kampus</strong> lain.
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
                                <span className="font-medium text-gray-600">Kampus / Status Mhsw:</span>
                                <span className="font-semibold">
                                    PI-A / {mahasiswa?.status_mahasiswa.nama || '-'}
                                    <span className="text-sm text-gray-500 ml-1">
                                        - {mahasiswa?.status_awal.nama || '-'}
                                    </span>
                                </span>
                            </div>
                        </div>
                    </div>

                    <Separator className="my-6" />

                    {/* Form Pindah Ke Kampus */}
                    <div className="space-y-6">
                        <h3 className="text-lg font-semibold">Pindah Ke Kampus:</h3>

                        <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Kampus:
                                </label>
                                <ComboboxField
                                    placeholder="Pilih Kampus Tujuan"
                                    options={kampusOptions}
                                    value={formData.kampus_tujuan}
                                    onChange={(value) => handleInputChange('kampus_tujuan', value)}
                                    searchPlaceholder="Cari kampus..."
                                    emptyMessage="Kampus tidak ditemukan"
                                />
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-4 pt-6">
                            <Button
                                onClick={handleProsesPindah}
                                disabled={isProcessing}
                                className="bg-blue-600 hover:bg-blue-700"
                            >
                                {isProcessing ? 'Memproses...' : 'Proses Pindah Kampus'}
                            </Button>
                            <Button
                                variant="outline"
                                onClick={handleBatalPindah}
                                disabled={isProcessing}
                                className="bg-yellow-500 hover:bg-yellow-600 text-white border-yellow-500"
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

export default PindahKampus;

PindahKampus.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
