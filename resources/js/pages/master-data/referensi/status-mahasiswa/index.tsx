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
import { StatusMahasiswa ,StatusMahasiswaLink} from "@/types/master-data/referensi/status-mahasiswa";

interface IndexProps extends PageProps {
    statusMahasiswa: {
          data: StatusMahasiswa[];
          links: StatusMahasiswaLink[];
          current_page: number,
          per_page: number;
        };
        currentPage: number;
        perPage: number;
}

export default function Index() {
    const { statusMahasiswa, currentPage,perPage } = usePage<IndexProps>().props;
    const [deleteModal, setDeleteModal] = React.useState(false);

    const { data, setData, post, processing, errors, reset, transform } = useForm({
        id: 0 as number,
        kode: "",
        kampus_id: "",
        nama: "",
        nilai: 0,
        status_semester: false as boolean,
        keluar: false as boolean,
        status_kembali: false as boolean,
        def: false as boolean,
        lulus: false as boolean,
        status: false as boolean,
        open: false as boolean,
        isUpdate: false as boolean,

    });
const permissions = usePermissionsMap([
                            'master-data.referensi.status-mahasiswa.create',
                            'master-data.referensi.status-mahasiswa.update',
                            'master-data.referensi.status-mahasiswa.delete',
                        ]);
const paginationData = mapPaginationData(statusMahasiswa);
 const storeData = async(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        transform((data) => ({
            ...data,
            _method: data.isUpdate ? 'put' : 'post',
        }));

        const url = data.isUpdate
            ? route('master-data.referensi.status-mahasiswa.update', data.id)
            : route('master-data.referensi.status-mahasiswa.store');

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

    const handleModalUpdate = (status: StatusMahasiswa) => {
        setData({
            id: status.id,
            kode: status.kode,
            kampus_id: status.kampus_id ?? "",
            nama: status.nama,
            nilai: status.nilai,
            status_semester: status.status_semester,
            keluar: status.keluar,
            status_kembali: status.status_kembali,
            def: status.def,
            lulus: status.lulus,
            status: status.status,
            open: true,
            isUpdate: true,


        });
        document.body.style.pointerEvents = '';

    };

    const handleModalDelete = (status: StatusMahasiswa) => {
        setDeleteModal(true);
        setData(prevData => ({
            ...prevData,
            id: status.id,
        }));
        document.body.style.pointerEvents = '';
    };

    const handleModalAdd = () => {
        setData({
            id: 0,
            kode: "",
            kampus_id: "",
            nama: "",
            nilai: 0,
            status_semester: false,
            keluar: false,
            status_kembali: false,
            def: false,
            lulus: false,
            status: true,
            open: true,
            isUpdate: false,

        });
    };

    return (
            <>
            <Head title="Status mahasiswa"/>
            <div className="w-full">
                <Header title="Status mahasiswa" subtitle="Halaman ini digunakan untuk mengelola data Status mahasiswa">
                    <Dialog
                        key={data.open ? 'open' : 'closed'}
                        open={data.open}
                        onOpenChange={(open) => setData('open', open)}
                    >
                        {permissions['master-data.referensi.status-mahasiswa.create'] &&
                            <DialogTrigger className="px-4 py-2 flex items-center gap-2 rounded-lg text-sm font-semibold text-gray-700 border hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-900 focus:outline-none" onClick={handleModalAdd}>
                                <PlusCircle className="size-4" /> <span className="hidden sm:inline-flex">Status mahasiswa</span>
                            </DialogTrigger>
                         }
                        <DialogContent className="p-0">
                            <DialogHeader className="p-4 border-b">
                                <DialogTitle>{data.isUpdate ? 'Ubah' : 'Tambah'} Status mahasiswa</DialogTitle>
                                <DialogDescription className="text-sm">
                                    Form ini digunakan untuk {data.isUpdate ? 'mengubah data status mahasiswa' : 'menambahkan data status mahasiswa'}.
                                </DialogDescription>
                            </DialogHeader>
                            <form onSubmit={storeData}>
                                <div className="p-4">
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>Kode</Label>
                                        <Input type="text" name="kode" value={data.kode} onChange={(e) => setData('kode', e.target.value)} placeholder="Masukkan kode Status Mahasiswa"/>
                                        <p className="text-red-500 text-xs">{errors.kode}</p>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>Nama</Label>
                                        <Input type="text" name="nama" value={data.nama} onChange={(e) => setData('nama', e.target.value)} placeholder="Masukkan nama Status Mahasiswa"/>
                                        <p className="text-red-500 text-xs">{errors.nama}</p>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>Nilai</Label>
                                        <Input type="number" name="nilai" value={data.nilai} onChange={(e) => setData('nilai', Number(e.target.value))} placeholder="Masukkan nilai"/>
                                        <p className="text-red-500 text-xs">{errors.nilai}</p>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                                        <div className="mb-4 flex flex-col gap-2">
                                            <Label>Status Semester</Label>
                                            <Switch
                                                checked={data.status_semester}
                                                onCheckedChange={checked => setData('status_semester', checked)}
                                            />
                                            <p className="text-red-500 text-xs">{errors.status_semester}</p>
                                        </div>
                                        <div className="mb-4 flex flex-col gap-2">
                                            <Label>Keluar</Label>
                                            <Switch
                                                checked={data.keluar}
                                                onCheckedChange={checked => setData('keluar', checked)}
                                            />
                                            <p className="text-red-500 text-xs">{errors.keluar}</p>
                                        </div>
                                        <div className="mb-4 flex flex-col gap-2">
                                            <Label>Status Kembali</Label>
                                            <Switch
                                                checked={data.status_kembali}
                                                onCheckedChange={checked => setData('status_kembali', checked)}
                                            />
                                            <p className="text-red-500 text-xs">{errors.status_kembali}</p>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                                        <div className="mb-4 flex flex-col gap-2">
                                            <Label>Default</Label>
                                            <Switch
                                                checked={data.def}
                                                onCheckedChange={checked => setData('def', checked)}
                                            />
                                            <p className="text-red-500 text-xs">{errors.def}</p>
                                        </div>
                                        <div className="mb-4 flex flex-col gap-2">
                                            <Label>Lulus</Label>
                                            <Switch
                                                checked={data.lulus}
                                                onCheckedChange={checked => setData('lulus', checked)}
                                            />
                                            <p className="text-red-500 text-xs">{errors.lulus}</p>
                                        </div>
                                        <div className="mb-4 flex flex-col gap-2">
                                            <Label>Status</Label>
                                            <Switch
                                                checked={data.status}
                                                onCheckedChange={checked => setData('status', checked)}
                                            />
                                            <p className="text-red-500 text-xs">{errors.status}</p>
                                        </div>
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
                            url={route('master-data.referensi.status-mahasiswa.index')}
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
                                <TableHead>Status</TableHead>
                                <TableHead className="w-[10px] text-center">Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {statusMahasiswa.data.length === 0 ? (
                                    <TableEmpty colSpan={7} message="Status mahasiswa"/>
                                ) : (
                                    statusMahasiswa.data.map((posisi, index) => (
                                        <TableRow key={posisi.id}>
                                            <TableCell className="text-center">{++index + (statusMahasiswa.current_page - 1) * statusMahasiswa.per_page}</TableCell>
                                            <TableCell>{posisi.kode}</TableCell>
                                            <TableCell>{posisi.nama}</TableCell>

                                            <TableCell>
                                                <span className={`px-2 py-1 rounded-full text-xs ${posisi.status == true ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                    {posisi.status == true ? 'Aktif' : 'Tidak Aktif'}
                                                </span>
                                            </TableCell>
                                            <TableCell className="flex items-center justify-center gap-2">
                                            {(permissions['master-data.referensi.status-mahasiswa.update'] || permissions['master-data.referensi.status-mahasiswa.delete']) && (
                                                <ActionButton
                                                    permissionPrefix="master-data.referensi.status-mahasiswa"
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
                    <ModalDelete open={deleteModal} onOpenChange={setDeleteModal} url={route('master-data.referensi.status-mahasiswa.destroy', data.id)}/>
                    <PagePagination data={paginationData}/>
                </div>
            </div>
        </>
    );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
