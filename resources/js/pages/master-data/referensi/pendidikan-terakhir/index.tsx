import { ActionButton } from '@/components/action-button';
import { Header } from '@/components/header';
import { ModalDelete } from '@/components/modal-delete';
import PagePagination from '@/components/page-pagination';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Table, TableBody, TableCard, TableCell, TableEmpty, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { PageProps } from '@/types';
import { PendidikanTerakhir, PendidikanTerakhirLink } from '@/types/master-data/referensi/pendidikan-terakhir';
import { usePermissionsMap } from '@/utils/has-permissions';
import { mapPaginationData } from '@/utils/pagination-map';
import { showSwal } from '@/utils/swal';
import { Head, useForm, usePage } from '@inertiajs/react';
import { LoaderCircle, PlusCircle, Save, X } from 'lucide-react';
import React from 'react';

interface IndexProps extends PageProps {
    pendidikanTerakhir: {
        data: PendidikanTerakhir[];
        links: PendidikanTerakhirLink[];
        current_page: number;
        per_page: number;
    };
    currentPage: number;
    perPage: number;
}

export default function Index() {
    const { pendidikanTerakhir, currentPage, perPage } = usePage<IndexProps>().props;
    const [deleteModal, setDeleteModal] = React.useState(false);
    const { data, setData, post, processing, errors, reset, transform } = useForm({
        id: 0,
        kode: 1,
        nama: '',
        status: false as boolean,
        open: false as boolean,
        isUpdate: false as boolean,
    });

    // Permissions
    const permissions = usePermissionsMap([
        'master-data.referensi.pendidikan-terakhir.create',
        'master-data.referensi.pendidikan-terakhir.update',
        'master-data.referensi.pendidikan-terakhir.delete',
    ]);

    // Pagination mapping
    const paginationData = mapPaginationData(pendidikanTerakhir);

    const storeData = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        transform((data) => ({
            ...data,
            _method: data.isUpdate ? 'put' : 'post',
        }));

        const url = data.isUpdate
            ? route('master-data.referensi.pendidikan-terakhir.update', data.id)
            : route('master-data.referensi.pendidikan-terakhir.store');

        post(url, {
            onSuccess: () => {
                showSwal({
                    title: 'Success!',
                    text: `Data ${data.isUpdate ? 'updated' : 'created'} successfully!`,
                    icon: 'success',
                    showConfirmButton: false,
                    timer: 1500,
                });
                reset();
                setData('open', false);
            },
        });
    };

    const handleModalUpdate = (item: PendidikanTerakhir) => {
        setData({
            id: item.id,
            kode: item.kode,
            nama: item.nama,
            status: item.status,
            open: true,
            isUpdate: true,
        });
        document.body.style.pointerEvents = '';
    };

    const handleModalDelete = (item: PendidikanTerakhir) => {
        setDeleteModal(true);
        setData((prevData) => ({
            ...prevData,
            id: item.id,
        }));
        document.body.style.pointerEvents = '';
    };

    const handleModalAdd = () => {
        setData({
            id: 0,
            kode: 1,
            nama: '',
            status: false,
            open: true,
            isUpdate: false,
        });
    };

    return (
        <>
            <Head title="Pendidikan Terakhir" />
            <div className="w-full">
                <Header title="Pendidikan Terakhir" subtitle="Halaman ini digunakan untuk mengelola data Pendidikan Terakhir">
                    <Dialog key={data.open ? 'open' : 'closed'} open={data.open} onOpenChange={(open) => setData('open', open)}>
                        {permissions['master-data.referensi.pendidikan-terakhir.create'] && (
                            <DialogTrigger
                                className="flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100 focus:outline-none dark:text-gray-200 dark:hover:bg-gray-900"
                                onClick={handleModalAdd}
                            >
                                <PlusCircle className="size-4" /> <span className="hidden sm:inline-flex">Pendidikan Terakhir</span>
                            </DialogTrigger>
                        )}
                        <DialogContent className="p-0">
                            <DialogHeader className="border-b p-4">
                                <DialogTitle>{data.isUpdate ? 'Ubah' : 'Tambah'} Pendidikan Terakhir</DialogTitle>
                                <DialogDescription className="text-sm">
                                    Form ini digunakan untuk{' '}
                                    {data.isUpdate ? 'mengubah data pendidikan terakhir' : 'menambahkan data pendidikan terakhir'}
                                </DialogDescription>
                            </DialogHeader>
                            <form onSubmit={storeData}>
                                <div className="p-4">
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>Urutan</Label>
                                        <Input
                                            type="number"
                                            name="kode"
                                            value={data.kode}
                                            onChange={(e) => setData('kode', Number(e.target.value))}
                                            placeholder="Masukkan Urutan"
                                        />
                                        <p className="text-xs text-red-500">{errors.kode}</p>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>Nama</Label>
                                        <Input
                                            type="text"
                                            name="nama"
                                            value={data.nama}
                                            onChange={(e) => setData('nama', e.target.value)}
                                            placeholder="Masukkan nama Pendidikan Terakhir"
                                        />
                                        <p className="text-xs text-red-500">{errors.nama}</p>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>Status</Label>
                                        <Switch
                                            checked={Boolean(data.status)}
                                            onCheckedChange={(checked: boolean) => setData('status', Boolean(checked))}
                                        />
                                        <p className="text-xs text-red-500">{errors.status}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button
                                            variant="outline"
                                            type="button"
                                            onClick={() => {
                                                reset();
                                                setData('open', false);
                                            }}
                                        >
                                            <X /> Cancel
                                        </Button>
                                        <Button variant="default" type="submit" disabled={processing}>
                                            {processing ? <LoaderCircle className="animate-spin" /> : <Save />} Simpan Data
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
                            url={route('master-data.referensi.pendidikan-terakhir.index')}
                            placeholder="Cari data pendidikan berdasarkan kode atau nama"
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
                                {pendidikanTerakhir.data.length === 0 ? (
                                    <TableEmpty colSpan={5} message="Pendidikan Terakhir" />
                                ) : (
                                    pendidikanTerakhir.data.map((item, index) => (
                                        <TableRow key={item.id}>
                                            <TableCell className="text-center">
                                                {++index + (pendidikanTerakhir.current_page - 1) * pendidikanTerakhir.per_page}
                                            </TableCell>
                                            <TableCell>{item.kode}</TableCell>
                                            <TableCell>{item.nama}</TableCell>
                                            <TableCell>
                                                <span
                                                    className={`rounded-full px-2 py-1 text-xs ${item.status == true ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
                                                >
                                                    {item.status == true ? 'Aktif' : 'Tidak Aktif'}
                                                </span>
                                            </TableCell>
                                            <TableCell className="flex items-center justify-center gap-2">
                                                {(permissions['master-data.referensi.pendidikan-terakhir.update'] ||
                                                    permissions['master-data.referensi.pendidikan-terakhir.delete']) && (
                                                    <ActionButton
                                                        permissionPrefix="master-data.referensi.pendidikan-terakhir"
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
                    <ModalDelete
                        open={deleteModal}
                        onOpenChange={setDeleteModal}
                        url={route('master-data.referensi.pendidikan-terakhir.destroy', data.id)}
                    />
                    <PagePagination data={paginationData} />
                </div>
            </div>
        </>
    );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
