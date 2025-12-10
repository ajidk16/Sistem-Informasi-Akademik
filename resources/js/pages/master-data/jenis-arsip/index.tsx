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
import AppLayout  from "@/layouts/app-layout";
import { PageProps } from "@/types/index";
import { Head, useForm, usePage} from "@inertiajs/react";
import { LoaderCircle, PlusCircle, Save, X } from "lucide-react";
import { ModalDelete } from "@/components/modal-delete";
import { ActionButton } from "@/components/action-button";
import { Header } from "@/components/header";
import { JenisArsip, JenisArsipLink } from "@/types/master-data/jenis-arsip";
import { usePermissionsMap } from '@/utils/has-permissions';
import { mapPaginationData } from '@/utils/pagination-map';
import PagePagination from "@/components/page-pagination";
import { Switch } from "@/components/ui/switch"

interface IndexProps extends PageProps {
    jenis_arsip: {
      data: JenisArsip[];
      links: JenisArsipLink[];
      current_page: number,
      per_page: number,
    };
    currentPage: number;
    perPage: number;
}

export default function Index() {
    const { jenis_arsip, currentPage, perPage } = usePage<IndexProps>().props;
    const [deleteModal, setDeleteModal] = React.useState(false);
    const { data, setData, post, processing, errors, reset, transform } = useForm({
        id: 0,
        name: '',
        kode: '',
        status: '',
        open: false as boolean,
        isUpdate: false as boolean
    });

    // Fix: force remove pointer-events style on body when modal is closed
    React.useEffect(() => {
      if (!data.open) {
        document.body.style.pointerEvents = '';
      }
    }, [data.open])

    transform((data) => ({
        ...data,
        _method: data.isUpdate ? 'put' : 'post',
    }));

     // Permissions
    const permissions = usePermissionsMap([
        'master-data.jenis-arsip.create',
        'master-data.jenis-arsip.update',
        'master-data.jenis-arsip.delete',
    ]);
    // Mapping pagination data
    const paginationData = mapPaginationData(jenis_arsip);

    const handleModalUpdate = (arsip: JenisArsip) => {
        setData({
            id: arsip.id,
            name: arsip.name,
            kode: arsip.kode,
            status: arsip.status,
            open: true,
            isUpdate: true
        });
    };

    const handleModalDelete = (arsip: JenisArsip) => {

        setDeleteModal(true);
        setData(prevData => ({
            ...prevData,
            id: arsip.id,
        }));
         document.body.style.pointerEvents = '';
    };

    const handleModalAdd = () => {
        setData({
            id: 0,
            kode: '',
            name: '',
            status: 'aktif',
            open: true,
            isUpdate: false
        });
    };

    const storeData = async(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if(data.isUpdate)
            post(route('master-data.jenis-arsip.update', data.id), {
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
        else
            post(route('master-data.jenis-arsip.store'), {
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
            <Head title="Jenis Arsip"/>
            <div className="w-full">
                <Header title="Jenis Arsip" subtitle="Halaman ini digunakan untuk mengelola data Jenis Arsip pengguna">
                    <Dialog
                        key={data.open ? 'open' : 'closed'}
                        open={data.open}
                        onOpenChange={(open) => setData('open', open)}
                    >
                        {permissions['master-data.jenis-arsip.create'] &&
                            <DialogTrigger className="px-4 py-2 flex items-center gap-2 rounded-lg text-sm font-semibold text-gray-700 border hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-900 focus:outline-none" onClick={handleModalAdd}>
                                <PlusCircle className="size-4" /> <span className="hidden sm:inline-flex"> Jenis Arsip</span>
                            </DialogTrigger>
                        }
                        <DialogContent className="p-0">
                            <DialogHeader className="p-4 border-b">
                                <DialogTitle>{data.isUpdate ? 'Ubah' : 'Tambah'} Jenis Arsip</DialogTitle>
                                <DialogDescription className="text-sm">
                                    Form ini digunakan untuk {data.isUpdate ? 'mengubah data jenis arsip' : 'menambahkan data jenis arsip'}
                                </DialogDescription>
                            </DialogHeader>
                            <form onSubmit={storeData}>
                                <div className="p-4">
                                     <div className="mb-4 flex flex-col gap-2">
                                        <Label>Kode </Label>
                                        <Input type="text" name="kode" value={data.kode} onChange={(e) => setData('kode', e.target.value)}  placeholder="Masukkan kode jenis arsip"/>
                                        <p className="text-red-500 text-xs">{errors.kode}</p>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>Nama </Label>
                                        <Input type="text" name="name" value={data.name} onChange={(e) => setData('name', e.target.value)}  placeholder="Masukkan nama jenis arsip"/>
                                        <p className="text-red-500 text-xs">{errors.name}</p>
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
                <div className="p-6">
                    <div className="mb-5">
                        <TableFilter
                            withFilterPage
                            currentPage={currentPage}
                            perPage={perPage}
                            url={route('master-data.jenis-arsip.index')}
                            placeholder="Cari data names arsip berdasarkan nama arsip"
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
                                {jenis_arsip.data.length === 0 ? (
                                    <TableEmpty colSpan={3} message="data jenis arsip"/>
                                ) : (
                                    jenis_arsip.data.map((arsip, index) => (
                                        <TableRow key={arsip.id}>
                                            <TableCell className="text-center">{++index + (jenis_arsip.current_page - 1) * jenis_arsip.per_page}</TableCell>
                                            <TableCell>{arsip.kode}</TableCell>
                                            <TableCell>{arsip.name}</TableCell>
                                            <TableCell>{arsip.status}</TableCell>
                                            <TableCell className="flex items-center justify-center gap-2">
                                            {(permissions['master-data.jenis-arsip.update'] || permissions['master-data.jenis-arsip.delete']) && (
                                                <ActionButton
                                                    permissionPrefix="master-data.jenis-arsip"
                                                    isModal={true}
                                                    actionEdit={() => handleModalUpdate(arsip)}
                                                    actionDelete={() => handleModalDelete(arsip)}
                                                />
                                            )}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableCard>
                    <ModalDelete open={deleteModal} onOpenChange={setDeleteModal} url={route('master-data.jenis-arsip.destroy', data.id)}/>
                    <PagePagination data={paginationData}/>
                </div>
            </div>
        </>
    );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page}/>
