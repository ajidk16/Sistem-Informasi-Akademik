import React from "react";
import { Head, usePage, useForm } from "@inertiajs/react";
import AppLayout from "@/layouts/app-layout";
import { Header } from "@/components/header";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ActionButton } from "@/components/action-button";
import { ModalDelete } from "@/components/modal-delete";
import PagePagination from "@/components/page-pagination";
import { mapPaginationData } from '@/utils/pagination-map';
import {
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { LoaderCircle, PlusCircle, Save, X } from "lucide-react";
import BiayaTabs from './biayaTabs';
import { PageProps } from "@/types/index";
import { Komposisi, KomposisiLink } from "@/types/master-data/biaya/komposisi";
import { showSwal } from "@/utils/swal";
import { Switch } from "@/components/ui/switch"
import { Textarea } from '@/components/ui/textarea';
import { usePermissionsMap } from '@/utils';


interface IndexProps extends PageProps {
    komposisi: {
          data: Komposisi[];
          links: KomposisiLink[];
          current_page: number,
          per_page: number;
        };
    currentPage: number;
    perPage: number;
}

export default function Index() {
     const { komposisi, currentPage, perPage } = usePage<IndexProps>().props;
        const [deleteModal, setDeleteModal] = React.useState(false);
        const { data, setData, post, processing, errors, reset, transform } = useForm({
                id: 0,
                nama: '',
                keterangan: '',
                status: '',
                open: false as boolean,
                isUpdate: false as boolean
            });
    const paginationData = mapPaginationData(komposisi);

        // Fix: force remove pointer-events style on body when modal is closed
        React.useEffect(() => {
            if (!data.open) {
            document.body.style.pointerEvents = '';
            }
        }, [data.open])

    const permissions = usePermissionsMap([
        'master-data.biaya.komposisi.create',
        'master-data.biaya.komposisi.update',
        'master-data.biaya.komposisi.delete',
    ]);

        transform((data) => ({
            ...data,
            _method: data.isUpdate ? 'put' : 'post',
        }));

          const handleModalUpdate = (komp: Komposisi) => {
                setData({
                    id: komp.id,
                    nama: komp.nama,
                    keterangan: komp.keterangan,
                    status: komp.status,
                    open: true,
                    isUpdate: true
                });
            };

            const handleModalDelete = (komp: Komposisi) => {

                setDeleteModal(true);
                setData(prevData => ({
                    ...prevData,
                    id: komp.id,
                }));
                 document.body.style.pointerEvents = '';
            };

            const handleModalAdd = () => {
                setData({
                    id: 0,
                    keterangan: '',
                    nama: '',
                    status: 'aktif',
                    open: true,
                    isUpdate: false
                });
            };
             const storeData = async(e: React.FormEvent<HTMLFormElement>) => {
                    e.preventDefault();

                    if(data.isUpdate)
                        post(route('master-data.biaya-potongan.komposisi.update', data.id), {
                            onSuccess: () => {
                                 showSwal({
                                    title: "Success!",
                                    text: "Data updated successfully!",
                                    icon: "success",
                                    showConfirmButton: false,
                                    timer: 1500,
                                });
                                reset();
                            },
                        });
                    else
                        post(route('master-data.biaya-potongan.komposisi.store'), {
                            onSuccess: () => {
                                 showSwal({
                                    title: "Success!",
                                    text: "Data created successfully!",
                                    icon: "success",
                                    showConfirmButton: false,
                                    timer: 1500,
                                });
                                reset();
                            },
                        });
                }

    return (
        <>
            <Head title="Komposisi" />
            <div className="w-full">
                <Header title="Komposisi" subtitle="Halaman ini digunakan untuk mengelola data Komposisi.">
                    <Dialog
                        key={data.open ? 'open' : 'closed'}
                        open={data.open}
                        onOpenChange={(open) => setData('open', open)}
                    >


                        {permissions['master-data.biaya.komposisi.create'] &&
                            <>
                                <DialogTrigger className="px-4 py-2 flex items-center gap-2 rounded-lg text-sm font-semibold text-gray-700 border hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-900 focus:outline-none" onClick={handleModalAdd}>
                                    <PlusCircle className="size-4" /> <span className="hidden sm:inline-flex"> Komposisi</span>
                                </DialogTrigger>

                            </>

                        }
                        <DialogContent className="p-0">
                            <DialogHeader className="p-4 border-b">
                                <DialogTitle>{data.isUpdate ? 'Ubah' : 'Tambah'} komposisi</DialogTitle>
                                <DialogDescription className="text-sm">
                                    Form ini digunakan untuk {data.isUpdate ? 'mengubah data komposisi' : 'menambahkan data komposisi'}
                                </DialogDescription>
                            </DialogHeader>
                            <form onSubmit={storeData}>
                                <div className="p-4">

                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>Nama </Label>
                                        <Input type="text" name="name" value={data.nama} onChange={(e) => setData('nama', e.target.value)}  placeholder="Masukkan nama komposisi"/>
                                        <p className="text-red-500 text-xs">{errors.nama}</p>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>Keterangan </Label>
                                        <Textarea value={data.keterangan} onChange={(e) => setData('keterangan', e.target.value)} placeholder='Masukkan keterangan'/>
                                        <p className="text-red-500 text-xs">{errors.keterangan}</p>
                                    </div>
                                     <div className="mb-4 flex flex-col gap-2">
                                        <Label>Status </Label>
                                        <Switch
                                            checked={data.status === 'aktif'}
                                            onCheckedChange={checked => setData('status', checked ? 'aktif' : 'nonaktif')}
                                        />
                                        <p className="text-red-500 text-xs">{errors.status}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button variant="outline" type="button" onClick={() => { reset(); setData('open', false); }}>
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

                <div className="border-b border-gray-200 p-6 mb-4">
                    <BiayaTabs active={route().current() || ''} />
                </div>
                <div className="w-full">


                <div className="p-6">

                    <div className="mb-5">
                        <TableFilter
                            withFilterPage
                            currentPage={currentPage}
                            perPage={perPage}
                            url={route('master-data.biaya-potongan.komposisi.index')}
                            placeholder="Cari data komposisi berdasarkan nama komposisi"
                        />
                    </div>
                    <TableCard>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                <TableHead className="w-[10px] text-center">No</TableHead>
                                <TableHead>Kode</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="w-[10px] text-center">Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {komposisi.data.length === 0 ? (
                                    <TableEmpty colSpan={3} message="data Komposisi"/>
                                ) : (
                                    komposisi.data.map((komp, index) => (
                                        <TableRow key={komp.id}>
                                            <TableCell className="text-center">{++index + (komposisi.current_page - 1) * komposisi.per_page}</TableCell>
                                            <TableCell>{komp.nama}</TableCell>
                                            <TableCell>{komp.keterangan}</TableCell>
                                            <TableCell>{komp.status}</TableCell>
                                            <TableCell className="flex items-center justify-center gap-2">
                                                {(permissions['master-data.biaya.komposisi.update'] || permissions['master-data.biaya.komposisi.delete']) && (
                                                <ActionButton
                                                    permissionPrefix="master-data.biaya.komposisi"
                                                    isModal={true}
                                                    actionEdit={() => handleModalUpdate(komp)}
                                                    actionDelete={() => handleModalDelete(komp)}
                                                />
                                                )}

                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableCard>
                    <ModalDelete open={deleteModal} onOpenChange={setDeleteModal} url={route('master-data.biaya-potongan.komposisi.destroy', data.id)}/>
                    <PagePagination data={paginationData}/>
                </div>
                    </div>

            </div>
        </>
    );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
