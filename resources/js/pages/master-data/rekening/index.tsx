import React from "react";

import {
    Table,
    TableBody,
    TableCard,
    TableCell,
    TableEmpty,
    TableFilter,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import AppLayout  from "@/layouts/app-layout";
import { PageProps } from "@/types/index";
import { Button } from "@/components/ui/button";
import { PlusCircle} from "lucide-react";

import { Head,Link, usePage,useForm} from "@inertiajs/react";
import { ActionButton } from "@/components/action-button";
import { Header } from "@/components/header";
import { Rekening, RekeningLink } from "@/types/master-data/rekening";
import { usePermissionsMap } from '@/utils/has-permissions';
import { mapPaginationData } from '@/utils/pagination-map';
import PagePagination from "@/components/page-pagination";
import { ModalDelete } from "@/components/modal-delete"

interface IndexProps extends PageProps {
    rekening: {
      data: Rekening[];
      links: RekeningLink[];
      current_page: number,
      per_page: number,
    };
    currentPage: number;
    perPage: number;
}

export default function Index() {
    const { rekening, currentPage, perPage } = usePage<IndexProps>().props;
    const { data, setData} = useForm({
            id: 0,
        })
    console.log(rekening);
    const permissions = usePermissionsMap([
                                    'master-data.rekening.create',
                                    'master-data.rekening.update',
                                    'master-data.rekening.delete',
                                ]);
    const paginationData = mapPaginationData(rekening);
    const [deleteModal, setDeleteModal] = React.useState(false);

    const handleModalDelete = (rekening: Rekening) => {
            setDeleteModal(true);
            setData(prevData => ({
                ...prevData,
                id: rekening.id,
            }))
            document.body.style.pointerEvents = '';
        }

    return (
        <>
            <Head title="Rekening"/>
            <div className="w-full">
                <Header title="Rekening" subtitle="Halaman ini digunakan untuk mengelola data Rekening pengguna">
                    {permissions['master-data.rekening.create'] &&
                                            <Button asChild variant='outline'>
                                                <Link href={route('master-data.rekening.create')}>
                                                    <PlusCircle className="size-4"/> <span className="hidden sm:inline-flex"> Rekening</span>
                                                </Link>
                                            </Button>
                                        }
                </Header>
                <div className="p-6">
                    <div className="mb-5">
                        <TableFilter
                            withFilterPage
                            currentPage={currentPage}
                            perPage={perPage}
                            url={route('master-data.rekening.index')}
                            placeholder="Cari data rekening"
                        />
                    </div>
                    <TableCard>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                <TableHead className="w-[10px] text-center">No</TableHead>
                                <TableHead>Kode</TableHead>
                                <TableHead>Bank</TableHead>
                                <TableHead>Nomor</TableHead>
                                <TableHead>Name</TableHead>
                                    <TableHead>Kampus</TableHead>

                                <TableHead>Status</TableHead>
                                <TableHead className="w-[10px] text-center">Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {rekening.data.length === 0 ? (
                                    <TableEmpty colSpan={7} message="data rekening"/>
                                ) : (
                                    rekening.data.map((rek, index) => (
                                        <TableRow key={rek.id}>
                                            <TableCell className="text-center">{++index + (rekening.current_page - 1) * rekening.per_page}</TableCell>
                                            <TableCell>{rek.kode}</TableCell>
                                            <TableCell>{rek.bank}</TableCell>
                                            <TableCell>{rek.nomor_rekening}</TableCell>
                                            <TableCell>{rek.nama_rekening}</TableCell>
                                            <TableCell>{rek.kampus.nama}</TableCell>

                                            <TableCell>{rek.status}</TableCell>
                                            <TableCell className="flex items-center justify-center gap-2">
                                            {(permissions['master-data.rekening.update'] || permissions['master-data.rekening.delete']) && (
                                                <ActionButton
                                                    permissionPrefix="master-data.rekening"
                                                    actionEditHref={route('master-data.rekening.edit', rek.id)}

                                                    actionDelete={() => handleModalDelete(rek)}
                                                />
                                            )}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableCard>
                    <ModalDelete open={deleteModal} onOpenChange={setDeleteModal} url={route('master-data.rekening.destroy', data.id)}/>
                    <PagePagination data={paginationData}/>
                </div>
            </div>
        </>
    );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page}/>
