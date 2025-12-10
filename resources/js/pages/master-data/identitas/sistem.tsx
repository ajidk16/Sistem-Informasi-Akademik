import React from "react";
import { Head } from "@inertiajs/react";
import AppLayout from "@/layouts/app-layout";
import { Header } from "@/components/header";
import IdentitasTabs from './IdentitasTabs';

export default function Index() {

    return (
        <>
            <Head title="Identitas Univ" />
            <div className="w-full">
                <Header title="Identitas Universitas" subtitle="Halaman ini digunakan untuk mengelola data identitas universitas. Anda dapat mengubah nama, alamat, dan informasi lainnya yang berkaitan dengan universitas." />
                <div className="border-b border-gray-200 p-6 mb-4">
                    <IdentitasTabs active={route().current() || ''} />
                </div>
                <div className="w-full">
                    <div className="p-6">
                        <h1>Halaman Payment Gateway</h1>
                        <p>Halaman ini digunakan untuk mengelola konfigurasi payment gateway universitas, termasuk pengaturan API, metode pembayaran, dan lainnya.</p>
                    </div>
                    
                </div>
            </div>
        </>
    );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
