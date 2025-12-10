import { ActionButton } from '@/components/action-button';
import { Header } from '@/components/header';
import { ModalDelete } from '@/components/modal-delete';
import PagePagination from '@/components/page-pagination';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Table, TableBody, TableCard, TableCell, TableEmpty, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { InputSumberInformasi, SumberInformasiDto, SumberInformasiProps } from '@/types/kapmb/setup-pmb/sumber-informasi';
import { mapPaginationData, usePermissionsMap } from '@/utils';
import { Head, useForm, usePage } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import React, { FormEvent, useState } from 'react';
import { toast } from 'sonner';
import SetupPmbTabs from '../tabs';

const Index = () => {
    const [open, setOpen] = useState(false);
    const [isDelete, setIsDelete] = useState(false);
    const { setupPmb, currentPage, perPage } = usePage<SumberInformasiProps>().props;

    const paginationData = mapPaginationData(setupPmb);

    const handleUpdate = (row: SumberInformasiDto) => {
        setOpen(true);

        setData({
            id: row.id,
            kode: row.kode,
            nama: row.nama,
            catatan: row.catatan,
            status: row.status,
        });
        document.body.style.pointerEvents = '';
    };

    const permissions = usePermissionsMap([
        'kapmb.setup-pmb.sumber-informasi.create',
        'kapmb.setup-pmb.sumber-informasi.update',
        'kapmb.setup-pmb.sumber-informasi.delete',
        'kapmb.setup-pmb.sumber-informasi.view',
    ]);

    const handleDelete = (row: SumberInformasiDto) => {
        setIsDelete(true);
        setData({ id: row.id, kode: row.kode, nama: row.nama, catatan: row.catatan, status: row.status });
        document.body.style.pointerEvents = '';
    };

    const { data, setData, post, put, processing, errors, reset } = useForm<InputSumberInformasi>({
        kode: '',
        nama: '',
        catatan: '',
        status: false,
    });

    const handleClose = () => {
        setOpen(false);
        setData({
            kode: '',
            nama: '',
            catatan: '',
            status: false,
        });
        reset();
        setIsDelete(false);
        document.body.style.pointerEvents = '';
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const options = {
            onSuccess: () => {
                toast.success(data.id ? 'Sumber informasi berhasil diperbarui.' : 'Sumber informasi berhasil ditambahkan.');
                handleClose();
            },
            preserveState: true,
        };
        if (data.id) {
            put(route('kapmb.setup-pmb.sumber-informasi.update', data.id), options);
        } else {
            post(route('kapmb.setup-pmb.sumber-informasi.store'), options);
        }
    };

    return (
        <div className="min-h-screen bg-background">
            <Head title="Klasifikasi" />
            <div className="w-full">
                <Header title="Klasifikasi" subtitle="Manage the sources of information for new students">
                    {permissions['kapmb.setup-pmb.sumber-informasi.create'] && (
                        <Button variant="primary" className="ml-auto" onClick={() => setOpen(true)}>
                            <Plus className="mr-2" />
                            Tambah Sumber Informasi
                        </Button>
                    )}
                </Header>
                <div className="p-6">
                    <SetupPmbTabs />
                </div>
                <div className="w-full px-6 py-2">
                    <TableFilter
                        withFilterPage={true}
                        currentPage={currentPage}
                        perPage={perPage}
                        url={route('kapmb.setup-pmb.sumber-informasi.index')}
                        placeholder="Cari sumber informasi..."
                    />
                    <TableCard className="mt-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Kode</TableHead>
                                    <TableHead>Nama</TableHead>
                                    <TableHead>Catatan</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {setupPmb.data.length === 0 ? (
                                    <TableEmpty colSpan={5} message="Tidak ada sumber informasi yang ditemukan." />
                                ) : (
                                    setupPmb.data.map((item) => (
                                        <TableRow key={item.id}>
                                            <TableCell>{item.kode}</TableCell>
                                            <TableCell>{item.nama}</TableCell>
                                            <TableCell>{item.catatan}</TableCell>
                                            <TableCell>
                                                {' '}
                                                <Badge
                                                    variant={item.status ? 'default' : 'secondary'}
                                                    className={`font-medium ${item.status ? 'bg-green-500 text-white hover:bg-green-600' : 'bg-gray-100 text-gray-700'}`}
                                                >
                                                    {item.status ? 'Aktif' : 'Nonaktif'}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                {(permissions['kapmb.setup-pmb.sumber-informasi.update'] ||
                                                    permissions['kapmb.setup-pmb.sumber-informasi.delete']) && (
                                                    <ActionButton
                                                        permissionPrefix="kapmb.setup-pmb.sumber-informasi"
                                                        isModal={true}
                                                        actionEdit={() => handleUpdate(item)}
                                                        actionDelete={() => handleDelete(item)}
                                                    />
                                                )}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableCard>
                    <PagePagination data={paginationData} />
                </div>
            </div>
            <Dialog open={open} onOpenChange={handleClose}>
                <DialogContent className="max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>{data.id ? 'Edit Sumber Informasi' : 'Tambah Sumber Informasi'}</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-4">
                            <Label htmlFor="kode">Kode</Label>
                            <Input
                                id="kode"
                                name="kode"
                                value={data.kode}
                                onChange={(e) => setData('kode', e.target.value)}
                                placeholder="Masukkan kode sumber informasi"
                            />
                            {errors.kode && <p className="text-sm text-red-500">{errors.kode}</p>}
                        </div>
                        <div className="space-y-4">
                            <Label htmlFor="nama">Nama</Label>
                            <Input
                                id="nama"
                                name="nama"
                                value={data.nama}
                                onChange={(e) => setData('nama', e.target.value)}
                                placeholder="Masukkan nama sumber informasi"
                            />
                            {errors.nama && <p className="text-sm text-red-500">{errors.nama}</p>}
                        </div>
                        <div className="space-y-4">
                            <Label htmlFor="catatan">Catatan</Label>
                            <Input
                                id="catatan"
                                name="catatan"
                                value={data.catatan}
                                onChange={(e) => setData('catatan', e.target.value)}
                                placeholder="Masukkan catatan (opsional)"
                            />
                            {errors.catatan && <p className="text-sm text-red-500">{errors.catatan}</p>}
                        </div>
                        <div className="flex items-center space-x-2">
                            <Label htmlFor="status">Status</Label>
                            <Switch id="status" checked={data.status} onCheckedChange={(checked) => setData('status', checked)} />
                            <Label htmlFor="status">{data.status ? 'Aktif' : 'Nonaktif  '}</Label>
                            {errors.status && <p className="text-sm text-red-500">{errors.status}</p>}
                        </div>
                        <div className="flex justify-end space-x-2">
                            <Button variant="secondary" type="button" onClick={handleClose} disabled={processing}>
                                Batal
                            </Button>
                            <Button type="submit" variant="primary" disabled={processing}>
                                {data.id ? 'Perbarui' : 'Simpan'}
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
            <ModalDelete open={isDelete} onOpenChange={handleClose} url={route('kapmb.setup-pmb.sumber-informasi.destroy', data?.id || 0)} />
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
