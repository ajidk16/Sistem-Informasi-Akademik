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
import { usePermissionsMap } from '@/utils/has-permissions';
import { mapPaginationData } from '@/utils/pagination-map';
import PagePagination from "@/components/page-pagination";
import { Switch } from "@/components/ui/switch";
import { PosisiPegawai, PosisiPegawaiLink } from "@/types/master-data/referensi/posisi-pegawai";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface IndexProps extends PageProps {
    posisiPegawai: {
          data: PosisiPegawai[];
          links: PosisiPegawaiLink[];
          current_page: number,
          per_page: number;
        };
        currentPage: number;
        perPage: number;
}

export default function Index() {
    const { posisiPegawai, currentPage,perPage } = usePage<IndexProps>().props;
    const [deleteModal, setDeleteModal] = React.useState(false);

    const { data, setData, post, processing, errors, reset, transform } = useForm({
        id: 0,
        kode: "",
        nama: "",
        def: "N" as 'N' | 'Y',
        honor_mengajar: "N" as 'N' | 'Y',
        status: "aktif",
        open: false as boolean,
        isUpdate: false as boolean
    });

    const permissions = usePermissionsMap([
                            'master-data.referensi.posisi-pegawai.create',
                            'master-data.referensi.posisi-pegawai.update',
                            'master-data.referensi.posisi-pegawai.delete',
                        ]);
    const paginationData = mapPaginationData(posisiPegawai);

 const storeData = async(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        transform((data) => ({
            ...data,
            _method: data.isUpdate ? 'put' : 'post',
        }));

        const url = data.isUpdate
            ? route('master-data.referensi.posisi-pegawai.update', data.id)
            : route('master-data.referensi.posisi-pegawai.store');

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

    const handleModalUpdate = (posisi: PosisiPegawai) => {
        setData({
            id: posisi.id,
            kode: posisi.kode,
            nama: posisi.nama,
            def: posisi.def,
            honor_mengajar: posisi.honor_mengajar,
            status: posisi.status ,
            open: true,
            isUpdate: true
        });
        document.body.style.pointerEvents = '';

    };

    const handleModalDelete = (posisi: PosisiPegawai) => {
        setDeleteModal(true);
        setData(prevData => ({
            ...prevData,
            id: posisi.id,
        }));
        document.body.style.pointerEvents = '';
    };

    const handleModalAdd = () => {
        setData({
            id: 0,
            kode: "",
            nama: "",
            def: "N" as 'N' | 'Y',
            honor_mengajar: "N" as 'N' | 'Y',
            status: "aktif",
            open: true,
            isUpdate: false
        });
    };

    return (
            <>
            <Head title="Posisi Pegawai"/>
            <div className="w-full">
                <Header title="Posisi Pegawai" subtitle="Halaman ini digunakan untuk mengelola data Posisi Pegawai">
                    <Dialog
                        key={data.open ? 'open' : 'closed'}
                        open={data.open}
                        onOpenChange={(open) => setData('open', open)}
                    >
                        {permissions['master-data.referensi.posisi-pegawai.create'] &&
                            <DialogTrigger className="px-4 py-2 flex items-center gap-2 rounded-lg text-sm font-semibold text-gray-700 border hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-900 focus:outline-none" onClick={handleModalAdd}>
                                <PlusCircle className="size-4" /> <span className="hidden sm:inline-flex">Posisi Pegawai</span>
                            </DialogTrigger>
                         }
                        <DialogContent className="p-0">
                            <DialogHeader className="p-4 border-b">
                                <DialogTitle>{data.isUpdate ? 'Ubah' : 'Tambah'} Posisi Pegawai</DialogTitle>
                                <DialogDescription className="text-sm">
                                    Form ini digunakan untuk {data.isUpdate ? 'mengubah data posisi pegawai' : 'menambahkan data posisi pegawai'}.
                                </DialogDescription>
                            </DialogHeader>
                            <form onSubmit={storeData}>
                                <div className="p-4">
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>Kode</Label>
                                        <Input type="text" name="kode" value={data.kode} onChange={(e) => setData('kode', e.target.value)} placeholder="Masukkan kode Posisi Pegawai"/>
                                        <p className="text-red-500 text-xs">{errors.kode}</p>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>Nama</Label>
                                        <Input type="text" name="nama" value={data.nama} onChange={(e) => setData('nama', e.target.value)} placeholder="Masukkan nama Posisi Pegawai"/>
                                        <p className="text-red-500 text-xs">{errors.nama}</p>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>Def</Label>
                                        <Select value={data.def} onValueChange={v => setData('def', v as 'N' | 'Y')}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Pilih Def" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="N">Tidak</SelectItem>
                                                <SelectItem value="Y">Ya</SelectItem>

                                            </SelectContent>
                                        </Select>
                                        <p className="text-red-500 text-xs">{errors.def}</p>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>Honor Mengajar</Label>
                                        <Select value={data.honor_mengajar} onValueChange={v => setData('honor_mengajar', v as 'N' | 'Y')}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Pilih Honor" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="N">Tidak</SelectItem>
                                                <SelectItem value="Y">Ya</SelectItem>

                                            </SelectContent>
                                        </Select>
                                        <p className="text-red-500 text-xs">{errors.def}</p>
                                    </div>

                                     <div className="mb-4 flex flex-col gap-2">
                                        <Label>Status</Label>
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
                            url={route('master-data.referensi.posisi-pegawai.index')}
                            placeholder="Cari data  nama"
                        />
                    </div>
                    <TableCard>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                <TableHead className="w-[10px] text-center">No</TableHead>
                                <TableHead>Kode</TableHead>
                                <TableHead>Nama</TableHead>
                                <TableHead>Def</TableHead>
                                <TableHead>Honor Mengajar</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="w-[10px] text-center">Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {posisiPegawai.data.length === 0 ? (
                                    <TableEmpty colSpan={7} message="Posisi Pegawai"/>
                                ) : (
                                    posisiPegawai.data.map((posisi, index) => (
                                        <TableRow key={posisi.id}>
                                            <TableCell className="text-center">{++index + (posisiPegawai.current_page - 1) * posisiPegawai.per_page}</TableCell>
                                            <TableCell>{posisi.kode}</TableCell>
                                            <TableCell>{posisi.nama}</TableCell>
                                            <TableCell>{posisi.def}</TableCell>
                                            <TableCell>{posisi.honor_mengajar}</TableCell>

                                            <TableCell>
                                                <span className={`px-2 py-1 rounded-full text-xs ${posisi.status === 'aktif' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                    {posisi.status}
                                                </span>
                                            </TableCell>
                                            <TableCell className="flex items-center justify-center gap-2">
                                            {(permissions['master-data.referensi.posisi-pegawai.update'] || permissions['master-data.referensi.posisi-pegawai.delete']) && (
                                                <ActionButton
                                                    permissionPrefix="master-data.referensi.posisi-pegawai"
                                                    isModal={true}
                                                    actionEdit={() => handleModalUpdate(posisi)}
                                                    actionDelete={() => handleModalDelete(posisi)}
                                                />
                                            )}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableCard>
                    <ModalDelete open={deleteModal} onOpenChange={setDeleteModal} url={route('master-data.referensi.posisi-pegawai.destroy', data.id)}/>
                    <PagePagination data={paginationData}/>
                </div>
            </div>
        </>
    );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
