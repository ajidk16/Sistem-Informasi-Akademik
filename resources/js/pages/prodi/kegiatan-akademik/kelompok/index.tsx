'use client';

import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { Head ,Link} from '@inertiajs/react';
import React, { useState } from 'react';
import KegiatanAkademikTabs from '../tabs';
import AddModal from './add-modal';
import Section1 from './section1';
import Section2 from './section2';

const Index = () => {
    const [open, setOpen] = useState(false);

    // console.log('Kelompok Data:', kelompok);
    const handleClose = () => {
        setOpen(false);
        document.body.style.pointerEvents = '';
    };
    return (
        <div className="bg-background">
            <Head title="Kelompok Kegiatan Mahasiswa" />
            <div className="w-full">
                <Header title="Kelompok Kegiatan Mahasiswa" subtitle="Gunakan filter untuk menampilkan data kelompok" />
            </div>

            <div className="m-6">
                <KegiatanAkademikTabs />
            </div>

            <div className="m-6 flex items-center justify-start gap-2">
                <Button onClick={() => setOpen(true)}>Tambah Kelompok</Button>
                 <Link href={route('prodi.kegiatan-akademik.kelompok.list')} className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold border bg-secondary text-secondary-foreground hover:bg-secondary/80">
                                    Tampilkan List Kelompok
                                </Link>
            </div>

            <div className="m-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                <Section1 />
                <Section2 />
            </div>
            <AddModal  open={open} onOpenChange={handleClose} />
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
