import React from "react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { showSwal } from "@/utils/swal";
import AppLayout  from "@/layouts/app-layout";
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { LoaderCircle, Save, X } from "lucide-react";
import { ModalDelete } from "@/components/modal-delete";
import { ActionButton } from "@/components/action-button";
import { Header } from "@/components/header";
import { usePermissionsMap } from '@/utils/has-permissions';
import { mapPaginationData } from '@/utils/pagination-map';
import PagePagination from '@/components/page-pagination';
import { PageProps } from '@/types/index'
import { RfidLog, RfidLogLink } from '@/types/master-data/rfid-log';



interface IndexProps extends PageProps {
    logs: {
      data: RfidLog[];
      links: RfidLogLink[];
      current_page: number,
      per_page: number,
    };
    currentPage: number;
    perPage: number;
}

export default function Index() {
    const { logs, currentPage, perPage } = usePage<IndexProps>().props;
    const [deleteModal, setDeleteModal] = React.useState(false);
    const { data, setData, post, processing, errors, reset, transform } = useForm({
        id: 0,
        name: '',
        open: false as boolean,
        isUpdate: false as boolean
    });

    // Permissions
    const perms = usePermissionsMap([
        'authorization.rfid.log.delete',
    ]);

    // Pagination mapping
    const paginationData = mapPaginationData(logs);

    // Fix: force remove pointer-events style on body when modal is closed
    React.useEffect(() => {
      if (!data.open) {
        document.body.style.pointerEvents = '';
      }
    }, [data.open])

    transform((data) => ({
        ...data,
        _method: data.isUpdate ? 'put' : 'post',
    }))

    // const handleModalUpdate = (log: RfidLog) => {
    //     setData({
    //         id: log.id,
    //         name: log.card_id,
    //         open: true,
    //         isUpdate: true
    //     });
    // };

    const handleModalDelete = (log: RfidLog) => {

        setDeleteModal(true);
        setData(prevData => ({
            ...prevData,
            id: log.id,
        }));
         document.body.style.pointerEvents = '';
    };



    const storeData = async(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if(data.isUpdate)
            post(route('authorization.permissions.update', data.id), {
                onSuccess: () => {
                     showSwal({
                        title: "Success!",
                        text: "Data Berhasil disimpan!",
                        icon: "success",
                        showConfirmButton: false,
                        timer: 1500,
                    });
                    reset();
                },
            });
        else
            showSwal({
                title: "Info!",
                text: "Tidak Bisa disimpan!",
                icon: "info",
                showConfirmButton: false,
                timer: 1500,
            });
    }
    window.Echo.channel('read-rfid-channel')
        .listen('.ReadRfidEvent', (e: any) => {        // <-- pakai DOT di depan
            showSwal({
                title: "Info Kartu " + e.card_id,
                text: e.message,
                icon: e.status,
                // showConfirmButton: true,

            });

            router.get(route('authorization.rfid.logs.index'));
            // toast.success('Info Kartu ' + e.uuid);
            // setData('name',e.uuid);
        });
    return (
        <>
            <Head title="Rfid Log"/>
            <div className="w-full">
                <Header title="Rfid Log" subtitle="Halaman ini digunakan untuk mengelola data Rfid Log">
                    <Dialog
                        key={data.open ? 'open' : 'closed'}
                        open={data.open}
                        onOpenChange={(open) => setData('open', open)}
                    >

                        <DialogContent className="p-0">
                            <DialogHeader className="p-4 border-b">
                                <DialogTitle>{data.isUpdate ? 'Ubah' : 'Tambah'} Rfid Log</DialogTitle>
                                <DialogDescription className="text-sm">
                                    Form ini digunakan untuk {data.isUpdate ? 'mengubah data Rfid' : 'menambahkan data rfid'}
                                </DialogDescription>
                            </DialogHeader>
                            <form onSubmit={storeData}>
                                <div className="p-4">
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>Card ID</Label>
                                        <Input type="text" name="name" value={data.name} onChange={(e) => setData('name', e.target.value)}  placeholder="Masukkan nama hak akses"/>
                                        <p className="text-red-500 text-xs">{errors.name}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button variant="danger" type="button" onClick={() => { reset(); setData('open', false); }}>
                                            <X/> Cancel
                                        </Button>
                                        <Button variant="default" type="submit" disabled={processing}>
                                            {processing ? <LoaderCircle className="animate-spin" /> : <Save /> } Simpan Data
                                        </Button>
                                    </div>
                                </div>
                            </form>
                        </DialogContent>
                    </Dialog>
                </Header>
                <div className="p-6">
                    <div className="mb-5">
                        <TableFilter
                            withFilterPage
                            currentPage={currentPage}
                            perPage={perPage}
                            url={route('authorization.rfid.logs.index')}
                            placeholder="Cari data hak akses berdasarkan nama hak akses"
                        />
                    </div>
                    <TableCard>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[10px] text-center">No</TableHead>
                                    <TableHead>Card ID</TableHead>
                                    <TableHead>Mac Address</TableHead>
                                    <TableHead>IP Address</TableHead>
                                    <TableHead>Created At</TableHead>



                                <TableHead className="w-[10px] text-center">Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {logs.data.length === 0 ? (
                                    <TableEmpty colSpan={6} message="data Rfid Log"/>
                                ) : (
                                    logs.data.map((log: RfidLog, index: number) => (
                                        <TableRow key={log.id}>
                                            <TableCell className="text-center">{++index + (logs.current_page - 1) * logs.per_page}</TableCell>
                                            <TableCell>{log.card_id}</TableCell>
                                            <TableCell>{log.mac_address}</TableCell>
                                            <TableCell>{log.ip_address}</TableCell>
                                            <TableCell>{log.created_at}</TableCell>



                                            <TableCell className="flex items-center justify-center gap-2">
                                            {(perms['authorization.rfid.log.update'] || perms['authorization.rfid.log.delete']) && (
                                                <ActionButton
                                                    permissionPrefix="authorization.rfid.log"
                                                    isModal={true}
                                                    // actionEdit={() => handleModalUpdate(log)}
                                                    actionDelete={() => handleModalDelete(log)}
                                                />
                                            )}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableCard>
                    <ModalDelete open={deleteModal} onOpenChange={setDeleteModal} url={route('authorization.rfid.logs.destroy', data.id)}/>
                    <PagePagination data={paginationData}/>
                </div>
            </div>
        </>
    );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page}/>
