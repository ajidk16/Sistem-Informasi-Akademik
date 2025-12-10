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
import { LoaderCircle, PlusCircle, Save, X } from "lucide-react";
import { ModalDelete } from "@/components/modal-delete";
import { ActionButton } from "@/components/action-button";
import { Header } from "@/components/header";
import { Jenjang, JenjangLink } from "@/types/master-data/jenjang";
import { usePermissionsMap } from '@/utils/has-permissions';
import { mapPaginationData } from '@/utils/pagination-map';
import { Switch } from "@/components/ui/switch";
import PagePagination from '@/components/page-pagination';

interface IndexProps extends PageProps {
    jenjangs: {
          data: Jenjang[];
          links: JenjangLink[];
          current_page: number,
          per_page: number;
        };
        currentPage: number;
        perPage: number;
}

export default function Index() {
    const { jenjangs, currentPage,perPage } = usePage<IndexProps>().props;
    const [deleteModal, setDeleteModal] = React.useState(false);
    const { data, setData, post, processing, errors, reset, transform } = useForm({
        id: 0,
        kode: "",
        nama: "",
        status: "aktif",
        open: false as boolean,
        isUpdate: false as boolean
    });

    // Permissions
    const permissions = usePermissionsMap([
        'master-data.referensi.jenjang.create',
        'master-data.referensi.jenjang.update',
        'master-data.referensi.jenjang.delete',
    ]);

    // Pagination mapping
    const paginationData = mapPaginationData(jenjangs);

 const storeData = async(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        transform((data) => ({
            ...data,
            _method: data.isUpdate ? 'put' : 'post',
        }));

        const url = data.isUpdate
            ? route('master-data.referensi.jenjang.update', data.id)
            : route('master-data.referensi.jenjang.store');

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

    const handleModalUpdate = (jenjang: Jenjang) => {
        setData({
            id: jenjang.id,
            kode: jenjang.kode,
            nama: jenjang.nama,
            status: jenjang.status ,
            open: true,
            isUpdate: true
        });
        document.body.style.pointerEvents = '';

    };

    const handleModalDelete = (jenjang: Jenjang) => {
        setDeleteModal(true);
        setData(prevData => ({
            ...prevData,
            id: jenjang.id,
        }));
        document.body.style.pointerEvents = '';
    };

    const handleModalAdd = () => {
        setData({
            id: 0,
            kode: "",
            nama: "",
            status: "aktif",
            open: true,
            isUpdate: false
        });
    };

    return (
        <>
        <Head title="Jenjang"/>
        <div className="w-full">
            <Header title="Jenjang" subtitle="Halaman ini digunakan untuk mengelola data Jenjang">
                <Dialog
                    key={data.open ? 'open' : 'closed'}
                    open={data.open}
                    onOpenChange={(open) => setData('open', open)}
                >
                    {permissions['master-data.referensi.jenjang.create'] &&
                        <DialogTrigger className="px-4 py-2 flex items-center gap-2 rounded-lg text-sm font-semibold text-gray-700 border hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-900 focus:outline-none" onClick={handleModalAdd}>
                            <PlusCircle className="size-4" /> <span className="hidden sm:inline-flex">Jenjang</span>
                        </DialogTrigger>
                    }
                    <DialogContent className="p-0">
                        <DialogHeader className="p-4 border-b">
                            <DialogTitle>{data.isUpdate ? 'Ubah' : 'Tambah'} Jenjang</DialogTitle>
                            <DialogDescription className="text-sm">
                                Form ini digunakan untuk {data.isUpdate ? 'mengubah data jenjang' : 'menambahkan data jenjang'}
                            </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={storeData}>
                            <div className="p-4">
                                <div className="mb-4 flex flex-col gap-2">
                                    <Label>Kode</Label>
                                    <Input type="text" name="kode" value={data.kode} onChange={(e) => setData('kode', e.target.value)} placeholder="Masukkan kode"/>
                                    <p className="text-red-500 text-xs">{errors.kode}</p>
                                </div>
                                <div className="mb-4 flex flex-col gap-2">
                                    <Label>Nama</Label>
                                    <Input type="text" name="nama" value={data.nama} onChange={(e) => setData('nama', e.target.value)} placeholder="Masukkan nama jenjang"/>
                                    <p className="text-red-500 text-xs">{errors.nama}</p>
                                </div>
                                <div className="mb-4 flex flex-col gap-2">
                                    <Label>Status</Label>
                                    <Switch
                                        checked={data.status === 'aktif'}
                                        onCheckedChange={(checked: boolean) => setData('status', checked ? 'aktif' : 'nonaktif')}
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
                        url={route('master-data.referensi.jenjang.index')}
                        placeholder="Cari data jenjang berdasarkan kode atau nama"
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
                            {jenjangs.data.length === 0 ? (
                                <TableEmpty colSpan={5} message="Jenjang"/>
                            ) : (
                                jenjangs.data.map((jenjang, index) => (
                                    <TableRow key={jenjang.id}>
                                        <TableCell className="text-center">{++index + (jenjangs.current_page - 1) * jenjangs.per_page}</TableCell>
                                        <TableCell>{jenjang.kode}</TableCell>
                                        <TableCell>{jenjang.nama}</TableCell>
                                        <TableCell>
                                            <span className={`px-2 py-1 rounded-full text-xs ${jenjang.status === 'aktif' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                {jenjang.status}
                                            </span>
                                        </TableCell>
                                        <TableCell className="flex items-center justify-center gap-2">
                                        {(permissions['master-data.referensi.jenjang.update'] || permissions['master-data.referensi.jenjang.delete']) && (
                                            <ActionButton
                                                permissionPrefix="master-data.referensi.jenjang"
                                                isModal={true}
                                                actionEdit={() => handleModalUpdate(jenjang)}
                                                actionDelete={() => handleModalDelete(jenjang)}
                                            />
                                        )}
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </TableCard>
                <ModalDelete open={deleteModal} onOpenChange={setDeleteModal} url={route('master-data.referensi.jenjang.destroy', data.id)}/>
                <PagePagination data={paginationData}/>
            </div>
        </div>
    </>
    );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
