import React from "react";
import { Head, usePage, Link } from "@inertiajs/react";
import AppLayout from "@/layouts/app-layout";
import { Header } from "@/components/header";
import { PageProps } from "@/types/index";
import { Table, TableFilter, TableBody, TableCard, TableCell, TableEmpty, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { UniversitasFormData, UniversitasLink } from "@/types/master-data/universitas";
import PagePagination from "@/components/page-pagination";
import { Button } from '@/components/ui/button';
import { PlusCircle ,Edit} from 'lucide-react';
import IdentitasTabs from './IdentitasTabs';
import { mapPaginationData } from '@/utils/pagination-map';
interface IndexProps extends PageProps {
    universitas: {
      data: UniversitasFormData[];
      links: UniversitasLink[];
      current_page: number,
      per_page: number;
    };
    currentPage: number;
    perPage: number;
}

export default function Index() {
    const { universitas, currentPage, perPage } = usePage<IndexProps>().props;
    const paginationData = mapPaginationData(universitas);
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
                        <div className="mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                            <Button asChild variant='outline'>
                                <Link href={route('master-data.identitas.universitas.create')}>
                                    <PlusCircle className="size-4" /> <span className="hidden sm:inline-flex"> Universitas</span>
                                </Link>
                            </Button>
                            <TableFilter
                                withFilterPage
                                currentPage={currentPage}
                                perPage={perPage}
                                url={route('master-data.identitas.universitas.index')}
                                placeholder="Cari data universitas berdasarkan kode, nama, atau keterangan"
                            />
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
                                    {universitas.data.length === 0 ? (
                                        <TableEmpty colSpan={5} message="Data universitas" />
                                    ) : (
                                        universitas.data.map((univ, index) => (
                                            <TableRow key={univ.id}>
                                                <TableCell className="text-center">{index + 1 + (universitas.current_page - 1) * universitas.per_page}</TableCell>
                                                <TableCell>{univ.kode_universitas || univ.kode}</TableCell>
                                                <TableCell>{univ.name}</TableCell>
                                                <TableCell>{univ.status}</TableCell>
                                                <TableCell className="flex items-center justify-center gap-2">
                                                    <Link href={route('master-data.identitas.universitas.edit', univ.id)} ><Edit className="w-4 h-4" /></Link>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    )}
                                </TableBody>
                            </Table>
                        </TableCard>
                        <PagePagination data={paginationData} />
                    </div>
                </div>
            </div>
        </>
    );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
