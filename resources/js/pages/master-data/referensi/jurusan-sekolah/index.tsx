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
import { JenisSekolah, JenisSekolahLink } from '@/types/master-data/referensi/jenis-sekolah';
import { JurusanSekolah, JurusanSekolahLink } from '@/types/master-data/referensi/jurusan-sekolah';

interface IndexProps extends PageProps {
    jurusanSekolah: {
          data: JurusanSekolah[];
          links: JurusanSekolahLink[];
          current_page: number,
          per_page: number;
        };
        currentPage: number;
        perPage: number;
}

export default function Index() {
    const { jurusanSekolah, currentPage,perPage } = usePage<IndexProps>().props;
    const [deleteModal, setDeleteModal] = React.useState(false);
    const { data, setData, post, processing, errors, reset, transform } = useForm({
        id: 0,
        kode: "",
        nama: "",
        bidang_keahlian:"",
        program_studi: "",
        kompetensi: "",
        status: false as boolean,
        open: false as boolean,
        isUpdate: false as boolean
    });

    // Permissions
    const permissions = usePermissionsMap([
        'master-data.referensi.jurusan-sekolah.create',
        'master-data.referensi.jurusan-sekolah.update',
        'master-data.referensi.jurusan-sekolah.delete',
    ]);

    // Pagination mapping
    const paginationData = mapPaginationData(jurusanSekolah);

 const storeData = async(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        transform((data) => ({
            ...data,
            _method: data.isUpdate ? 'put' : 'post',
        }));

        const url = data.isUpdate
            ? route('master-data.referensi.jurusan-sekolah.update', data.id)
            : route('master-data.referensi.jurusan-sekolah.store');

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

    const handleModalUpdate = (item: JurusanSekolah) => {
        setData({
            id: item.id,
            kode: item.kode,
            nama: item.nama,
            bidang_keahlian: item.bidang_keahlian,
            program_studi: item.program_studi,
            kompetensi: item.kompetensi,
            status: item.status,
            open: true,
            isUpdate: true
        });
        document.body.style.pointerEvents = '';

    };

    const handleModalDelete = (item: JurusanSekolah) => {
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
            bidang_keahlian: "",
            program_studi: "",
            kompetensi: "",
            status: false,
            open: true,
            isUpdate: false
        });
    };

    return (
        <>
        <Head title="Jurusan Sekolah"/>
        <div className="w-full">
            <Header title="Jurusan Sekolah" subtitle="Halaman ini digunakan untuk mengelola data Jurusan Sekolah" >

            <Dialog
                key={data.open ? 'open' : 'closed'}
                open={data.open}
                onOpenChange={(open) => setData('open', open)}
            >
                {permissions['master-data.referensi.jurusan-sekolah.create'] &&
                    <DialogTrigger className="px-4 py-2 flex items-center gap-2 rounded-lg text-sm font-semibold text-gray-700 border hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-900 focus:outline-none" onClick={handleModalAdd}>
                        <PlusCircle className="size-4" /> <span className="hidden sm:inline-flex">Jurusan Sekolah</span>
                    </DialogTrigger>
                }
                <DialogContent className="p-0">
                    <DialogHeader className="p-4 border-b">
                        <DialogTitle>{data.isUpdate ? 'Ubah' : 'Tambah'} Jurusan Sekolah</DialogTitle>
                        <DialogDescription className="text-sm">
                            Form ini digunakan untuk {data.isUpdate ? 'mengubah data jurusan sekolah' : 'menambahkan data jurusan sekolah'}
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={storeData}>
                        <div className="p-4">
                            <div className="mb-4 flex flex-col gap-2">
                                <Label>Kode</Label>
                                <Input type="text" name="nama" value={data.kode} onChange={(e) => setData('kode', e.target.value)} placeholder="Masukkan kode Jurusan Sekolah"/>
                                <p className="text-red-500 text-xs">{errors.kode}</p>
                            </div>
                            <div className="mb-4 flex flex-col gap-2">
                                <Label>Nama</Label>
                                <Input type="text" name="nama" value={data.nama} onChange={(e) => setData('nama', e.target.value)} placeholder="Masukkan nama Jurusan Sekolah"/>
                                <p className="text-red-500 text-xs">{errors.nama}</p>
                            </div>
                            <div className="mb-4 flex flex-col gap-2">
                                <Label>Bidang Keahlian</Label>
                                <Input type="text" name="kode" value={data.bidang_keahlian} onChange={(e) => setData('bidang_keahlian', e.target.value)} placeholder="Masukkan bidang keahlian"/>
                                <p className="text-red-500 text-xs">{errors.bidang_keahlian}</p>
                            </div>
                            <div className="mb-4 flex flex-col gap-2">
                                <Label>Program Studi</Label>
                                <Input type="text" name="program_studi" value={data.program_studi} onChange={(e) => setData('program_studi', e.target.value)} placeholder="Masukkan program studi"/>
                                <p className="text-red-500 text-xs">{errors.program_studi}</p>
                            </div>
                            <div className="mb-4 flex flex-col gap-2">
                                <Label>Kompetensi</Label>
                                <Input type="text" name="kode" value={data.kompetensi} onChange={(e) => setData('kompetensi', e.target.value)} placeholder="Masukkan kompetensi"/>
                                <p className="text-red-500 text-xs">{errors.kompetensi}</p>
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
                        url={route('master-data.referensi.jurusan-sekolah.index')}
                        placeholder="Cari data jurusan sekolah berdasarkan  nama"
                    />
                </div>
                <TableCard>
                    <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead className="w-[10px] text-center">No</TableHead>
                            <TableHead>Kode</TableHead>
                            <TableHead>Nama</TableHead>
                                <TableHead>Bidang Keahlian</TableHead>
                                <TableHead>Program Studi</TableHead>
                                <TableHead>Kompetensi</TableHead>

                            <TableHead>Status</TableHead>
                            <TableHead className="w-[10px] text-center">Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {jurusanSekolah.data.length === 0 ? (
                                <TableEmpty colSpan={5} message="Jurusan Sekolah"/>
                            ) : (
                                jurusanSekolah.data.map((item, index) => (
                                    <TableRow key={item.id}>
                                        <TableCell className="text-center">{++index + (jurusanSekolah.current_page - 1) * jurusanSekolah.per_page}</TableCell>
                                        <TableCell>{item.kode}</TableCell>
                                        <TableCell>{item.nama}</TableCell>
                                        <TableCell>{item.bidang_keahlian}</TableCell>
                                        <TableCell>{item.program_studi}</TableCell>
                                        <TableCell>{item.kompetensi}</TableCell>

                                        <TableCell>
                                            <span className={`px-2 py-1 rounded-full text-xs ${item.status == true ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                {item.status == true ? 'Aktif' : 'Tidak Aktif'}
                                            </span>
                                        </TableCell>
                                        <TableCell className="flex items-center justify-center gap-2">
                                        {(permissions['master-data.referensi.jurusan-sekolah.update'] || permissions['master-data.referensi.jurusan-sekolah.delete']) && (
                                            <ActionButton
                                                permissionPrefix="master-data.referensi.jurusan-sekolah"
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
                <ModalDelete open={deleteModal} onOpenChange={setDeleteModal} url={route('master-data.referensi.jurusan-sekolah.destroy', data.id)}/>
                <PagePagination data={paginationData}/>

            </div>
        </div>
    </>
    );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
