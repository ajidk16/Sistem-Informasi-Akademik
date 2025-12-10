import React from "react";
import { Head, Link } from "@inertiajs/react";
import AppLayout from "@/layouts/app-layout";
import { Header } from "@/components/header";
import { Table,  TableBody, TableCard, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import BiayaTabs from './biayaTabs';



export default function Index() {

    return (
        <>
            <Head title="Beasiswa" />
            <div className="w-full">
                <Header title="Beasiswa" subtitle="Halaman ini digunakan untuk mengelola data Beasiswa." />
                <div className="border-b border-gray-200 p-6 mb-4">
                    <BiayaTabs active={route().current() || ''} />
                </div>
                <div className="w-full">
                    <div className="p-6">
                        <div className="mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                            <Button asChild variant='outline'>
                                <Link href={route('master-data.identitas.universitas.create')}>
                                    <PlusCircle className="size-4" /> <span className="hidden sm:inline-flex"> Beasiswa</span>
                                </Link>
                            </Button>

                        </div>
                        <TableCard>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[10px] text-center">No</TableHead>
                                        <TableHead>Kode</TableHead>
                                        <TableHead>Nama</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead className="w-[10px] text-center">Aksi</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>

                                </TableBody>
                            </Table>
                        </TableCard>
                    </div>
                </div>
            </div>
        </>
    );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
