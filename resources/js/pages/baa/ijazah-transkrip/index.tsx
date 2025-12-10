'use client';

import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { Printer } from 'lucide-react';
import React, { useState } from 'react';
import axios from 'axios';
import { AsyncComboboxField } from '@/components/shared/async-combobox-field';
import { toast } from 'sonner';

const Index = () => {


    // Ensure value type matches AsyncComboboxField (string). Use empty string when nothing selected.
    const [selectedMahasiswa, setSelectedMahasiswa] = useState<string>('');

    // Add missing handler used by AsyncComboboxField
    const handleMahasiswaSelect = (mahasiswaId: string) => {
        setSelectedMahasiswa(mahasiswaId);
    };

    const handlePrintIjazah = async (jenis: number) => {
        if (!selectedMahasiswa) {
            toast.error('Pilih mahasiswa terlebih dahulu');
            return;
        }

        try {
            const response = await axios.get(`/dashboard/baa/ijazah-transkrip/print/${selectedMahasiswa}`, {
                params: { jenis },
                responseType: 'blob'
            });

            // Buat URL untuk download PDF
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `ijazah_${jenis === 1 ? 'sementara' : 'asli'}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);

            toast.success(`Ijazah ${jenis === 1 ? 'sementara' : 'asli'} berhasil dicetak!`);
        } catch (error: any) {
            const message = error.response?.data?.message || 'Gagal mencetak ijazah';
            toast.error(message);
        }
    };



    return (
        <div className="bg-background">
            <Head title="Cetak Ijazah & Transkrip" />
            <div className="w-full">
                <Header title="Cetak Ijazah & Transkrip" subtitle="Gunakan filter untuk menampilkan data mahasiswa" />
            </div>

            <Card className="m-6">
                <CardContent>
                        <div className="grid grid-cols-1 gap-4 mb-5 sm:grid-cols-1">
                            <AsyncComboboxField
                                label="Mahasiswa"
                                placeholder="Cari mahasiswa berdasarkan NIM atau nama..."
                                endpoint="/api/v1/master-data/mahasiswa/search"
                                value={selectedMahasiswa}
                                onValueChange={handleMahasiswaSelect}
                                searchPlaceholder="Ketik NIM atau nama mahasiswa..."
                                emptyMessage="Mahasiswa tidak ditemukan"
                            />
                        </div>

                </CardContent>
            </Card>

            <Card className={selectedMahasiswa ? 'm-6' : 'hidden'}>
                <CardContent>
                    <div className="flex items-center justify-center gap-4 bg-background">
                        {[
                            { label: 'Ijazah', onClick: () => handlePrintIjazah(2) },
                            { label: 'Ijazah Sementara', onClick: () => handlePrintIjazah(1) },
                            { label: 'Transkrip', onClick: () => alert('Cetak Transkrip!') },
                            { label: 'Transkrip Mutasi', onClick: () => alert('Cetak Transkrip Mutasi!') },
                        ].map(({ label, onClick }) => (
                            <Button key={label} className="flex-col gap-2 p-4" onClick={onClick}>
                                <Printer size={24} />
                                <span className="text-base font-semibold">{label}</span>
                            </Button>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
