import React from "react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogTrigger,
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
import AppLayout from "@/layouts/app-layout";
import { PageProps } from "@/types";
import { Head, useForm, usePage } from "@inertiajs/react";
import { LoaderCircle, PlusCircle, Save, X } from 'lucide-react';
import { ModalDelete } from "@/components/modal-delete";
import { ActionButton } from "@/components/action-button";
import { Header } from "@/components/header";
import { usePermissionsMap } from '@/utils/has-permissions';
import { mapPaginationData } from '@/utils/pagination-map';
import { Switch } from "@/components/ui/switch";
import PagePagination from '@/components/page-pagination';
import { BiayaStudi, BiayaStudiLink } from '@/types/master-data/referensi/biaya-studi';

interface IndexProps extends PageProps {
    biayaStudi: {
          data: BiayaStudi[];
          links: BiayaStudiLink[];
          current_page: number,
          per_page: number;
        };
        currentPage: number;
        perPage: number;
}

export default function Index() {
    const { biayaStudi, currentPage,perPage } = usePage<IndexProps>().props;
    const [deleteModal, setDeleteModal] = React.useState(false);
    const { data, setData, post, processing, errors, reset, transform } = useForm({
        id: 0,
        kode:"",
        nama: "",
        beasiswa: false as boolean,
        status: false as boolean,
        open: false as boolean,
        isUpdate: false as boolean
    });

    // Permissions
    const permissions = usePermissionsMap([
        'master-data.referensi.biaya-studi.create',
        'master-data.referensi.biaya-studi.update',
        'master-data.referensi.biaya-studi.delete',
    ]);

    // Pagination mapping
    const paginationData = mapPaginationData(biayaStudi);

 const storeData = async(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        transform((data) => ({
            ...data,
            _method: data.isUpdate ? 'put' : 'post',
        }));

        const url = data.isUpdate
            ? route('master-data.referensi.biaya-studi.update', data.id)
            : route('master-data.referensi.biaya-studi.store');

        post(url, {
            onSuccess: () => {
                showSwal({
                    title: "Success!",
                    text: `Data ${data.isUpdate ? 'updated' : 'created'} successfully!`,
                    icon: "success",
                    showConfirmButton: false,
                    timer: 1500,
                });
                reset();
                setData('open', false);
            },
        });
    }

    const handleModalUpdate = (item: BiayaStudi) => {
        setData({
            id: item.id,
            kode: item.kode,
            nama: item.nama,
            status: item.status,
            beasiswa: item.beasiswa,
            open: true,
            isUpdate: true
        });
        document.body.style.pointerEvents = '';

    };

    const handleModalDelete = (item: BiayaStudi) => {
        setDeleteModal(true);
        setData(prevData => ({
            ...prevData,
            id: item.id,
        }));
        document.body.style.pointerEvents = '';
    };

    const handleModalAdd = () => {
        setData({
            id: 0,
            kode: "",
            nama: "",
            beasiswa: false,
            status: false,
            open: true,
            isUpdate: false
        });
    };

    return (
        <>
        <Head title="Biaya Studi"/>
        <div className="w-full">
            <Header title="Biaya Studi" subtitle="Halaman ini digunakan untuk mengelola data Biaya Studi" >

            <Dialog
                key={data.open ? 'open' : 'closed'}
                open={data.open}
                onOpenChange={(open) => setData('open', open)}
            >
                {permissions['master-data.referensi.biaya-studi.create'] &&
                    <DialogTrigger className="px-4 py-2 flex items-center gap-2 rounded-lg text-sm font-semibold text-gray-700 border hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-900 focus:outline-none" onClick={handleModalAdd}>
                        <PlusCircle className="size-4" /> <span className="hidden sm:inline-flex">Biaya Studi</span>
                    </DialogTrigger>
                }
                <DialogContent className="p-0">
                    <DialogHeader className="p-4 border-b">
                        <DialogTitle>{data.isUpdate ? 'Ubah' : 'Tambah'} Biaya Studi</DialogTitle>
                        <DialogDescription className="text-sm">
                            Form ini digunakan untuk {data.isUpdate ? 'mengubah data biaya studi' : 'menambahkan data biaya studi'}
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={storeData}>
                        <div className="p-4">
                            <div className="mb-4 flex flex-col gap-2">
                                <Label>Kode</Label>
                                <Input type="text" name="kode" value={data.kode} onChange={(e) => setData('kode', e.target.value)} placeholder="Masukkan Kode"/>
                                <p className="text-red-500 text-xs">{errors.kode}</p>
                            </div>
                            <div className="mb-4 flex flex-col gap-2">
                                <Label>Nama</Label>
                                <Input type="text" name="nama" value={data.nama} onChange={(e) => setData('nama', e.target.value)} placeholder="Masukkan nama Pendidikan Terakhir"/>
                                <p className="text-red-500 text-xs">{errors.nama}</p>
                            </div>
                            <div className="mb-4 flex flex-col gap-2">
                                <Label>Beasiswa</Label>
                                <Switch
                                    checked={Boolean(data.beasiswa)}
                                    onCheckedChange={(checked: boolean) => setData('beasiswa', Boolean(checked))}
                                />
                                <p className="text-red-500 text-xs">{errors.status}</p>
                            </div>
                            <div className="mb-4 flex flex-col gap-2">
                                <Label>Status</Label>
                                <Switch
                                    checked={Boolean(data.status)}
                                    onCheckedChange={(checked: boolean) => setData('status', Boolean(checked))}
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

            <div className="p-6">
                <div className="mb-5">
                    <TableFilter
                        withFilterPage
                        currentPage={currentPage}
                        perPage={perPage}
                        url={route('master-data.referensi.biaya-studi.index')}
                        placeholder="Cari data biaya studi berdasarkan kode atau nama"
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
                            {biayaStudi.data.length === 0 ? (
                                <TableEmpty colSpan={5} message="Biaya Studi"/>
                            ) : (
                                biayaStudi.data.map((item, index) => (
                                    <TableRow key={item.id}>
                                        <TableCell className="text-center">{++index + (biayaStudi.current_page - 1) * biayaStudi.per_page}</TableCell>
                                        <TableCell>{item.kode}</TableCell>
                                        <TableCell>{item.nama}</TableCell>
                                        <TableCell>
                                            <span className={`px-2 py-1 rounded-full text-xs ${item.status == true ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                {item.status == true ? 'Aktif' : 'Tidak Aktif'}
                                            </span>
                                        </TableCell>
                                        <TableCell className="flex items-center justify-center gap-2">
                                        {(permissions['master-data.referensi.biaya-studi.update'] || permissions['master-data.referensi.biaya-studi.delete']) && (
                                            <ActionButton
                                                permissionPrefix="master-data.referensi.biaya-studi"
                                                isModal={true}
                                                actionEdit={() => handleModalUpdate(item)}
                                                actionDelete={() => handleModalDelete(item)}
                                            />
                                        )}
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </TableCard>
                <ModalDelete open={deleteModal} onOpenChange={setDeleteModal} url={route('master-data.referensi.biaya-studi.destroy', data.id)}/>
                <PagePagination data={paginationData}/>

            </div>
        </div>
    </>
    );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
