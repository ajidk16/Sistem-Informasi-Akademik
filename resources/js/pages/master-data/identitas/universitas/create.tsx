import React from "react";
import { Head } from "@inertiajs/react";
import AppLayout from "@/layouts/app-layout";
import { Header } from "@/components/header";
import UniversitasForm from "@/pages/master-data/identitas/universitas/UniversitasForm";
import IdentitasTabs from '../IdentitasTabs';

export default function Create() {
    return (
        <>
            <Head title="Tambah Universitas" />
            <div className="w-full">
                <Header title="Tambah Universitas" subtitle="Isi data universitas dengan lengkap dan benar." />
                <div className="border-b border-gray-200 p-6 mb-4">
                    <IdentitasTabs active={route().current() || ''} />

                </div>
                <div className="w-full">
                    <div className="p-6">
                        <UniversitasForm />
                    </div>
                </div>
            </div>
        </>
    );
}

Create.layout = (page: React.ReactNode) => <AppLayout children={page} />;
