import React from "react";
import { Button } from "@/components/ui/button";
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
import AppLayout from "@/layouts/app-layout";
import { PageProps } from "@/types/index";
import { Head, useForm,Link, usePage } from "@inertiajs/react";
import {  PlusCircle } from "lucide-react";
import { ModalDelete } from "@/components/modal-delete";
import { ActionButton } from "@/components/action-button";
import { Header } from "@/components/header";
import { usePermissionsMap } from '@/utils/has-permissions';
import { mapPaginationData } from '@/utils/pagination-map';
import PagePagination from "@/components/page-pagination";
import { Ruang,RuangLink } from "@/types/master-data/ruang";
import { Kampus } from "@/types/master-data/kampus";
interface IndexProps extends PageProps {
    ruang: {
          data: Ruang[];
          links: RuangLink[];
          current_page: number,
          per_page: number;
        };
    currentPage: number;
    perPage: number;
    kampus: Kampus[];
}

export default function Index() {
    const { ruang, currentPage,perPage,kampus } = usePage<IndexProps>().props;
    const [deleteModal, setDeleteModal] = React.useState(false);
    const { data, setData} = useForm({
        id: 0,

    })

    const permissions = usePermissionsMap([
                                        'master-data.ruang.create',
                                        'master-data.ruang.update',
                                        'master-data.ruang.delete',
                                    ]);
    const paginationData = mapPaginationData(ruang);

    const handleModalDelete = (r: Ruang) => {
        setDeleteModal(true);
        setData(prevData => ({
            ...prevData,
            id: r.id,
        }))
        document.body.style.pointerEvents = '';
    }



    return (
            <>
            <Head title="Ruang"/>
            <div className="w-full">
                <Header title="Ruang" subtitle="Halaman ini digunakan untuk mengelola data ruang">


                    {permissions['master-data.ruang.create'] &&
                        <Button asChild variant='outline'>
                            <Link href={route('master-data.ruang.create')}>
                                <PlusCircle className="size-4"/> <span className="hidden sm:inline-flex">Ruang</span>
                            </Link>
                        </Button>
                    }

                </Header>
                <div className="p-6">

                    <div className="mb-5">
                        <TableFilter
                            withFilterPage
                            currentPage={currentPage}
                            optionsKampus={kampus}
                            withFilterKampus
                            perPage={perPage}
                            url={route('master-data.ruang.index')}
                            placeholder="Cari data ruang berdasarkan kode atau nama"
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
                                {ruang.data.length === 0 ? (
                                    <TableEmpty colSpan={5} message="ruang"/>
                                ) : (
                                    ruang.data.map((r, index) => (
                                        <TableRow key={r.id}>
                                            <TableCell className="text-center">{++index + (ruang.current_page - 1) * ruang.per_page}</TableCell>
                                            <TableCell>{r.kode}</TableCell>
                                            <TableCell>{r.nama}</TableCell>
                                            <TableCell>
                                                <span className={`px-2 py-1 rounded-full text-xs ${r.status === 'aktif' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                    {r.status}
                                                </span>
                                            </TableCell>
                                            <TableCell className="flex items-center justify-center gap-2">
                                            {(permissions['master-data.ruang.update'] || permissions['master-data.ruang.delete']) && (
                                                <ActionButton
                                                    permissionPrefix="master-data.ruang"
                                                    actionDelete={() => handleModalDelete(r)}
                                                    actionEditHref={route('master-data.ruang.edit', r.id)}
                                                />
                                            )}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableCard>
                    <ModalDelete open={deleteModal} onOpenChange={setDeleteModal} url={route('master-data.ruang.destroy', data.id)}/>
                    <PagePagination data={paginationData}/>
                </div>
            </div>
        </>
    );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
