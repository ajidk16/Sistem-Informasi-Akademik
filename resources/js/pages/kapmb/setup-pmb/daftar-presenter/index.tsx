import { ActionButton } from '@/components/action-button';
import { Header } from '@/components/header';
import PagePagination from '@/components/page-pagination';
import DynamicDropdown, { MenuNode } from '@/components/shared/dynamic-dropdown';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Table, TableBody, TableCard, TableCell, TableEmpty, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { DataPresenterDto, IndexProps, InputData } from '@/types/kapmb/setup-pmb/data-presenter';
import { mapPaginationData, usePermissionsMap } from '@/utils';
import { Head, useForm, usePage } from '@inertiajs/react';
import { PlusCircle } from 'lucide-react';
import React, { FormEvent, useState } from 'react'; // Impor useEffect
import { toast } from 'sonner';
import SetupPmbTabs from '../tabs';
import api from '@/lib/clients/api';

const menuCetakLaporan: MenuNode[] = [
    {
        type: 'group',
        items: [
            {
                type: 'item',
                label: 'Copy',
                onSelect: async () => {
                    try {
                        const response = await api.get(route('kapmb.setup-pmb.daftar-presenter.copy'));
                        await navigator.clipboard.writeText(JSON.stringify(response.data));

                        toast.success('daftar presenter berhasil disalin ke clipboard');
                    } catch (error) {
                        toast.error('Gagal copy data ke clipboard');
                        console.error('Error copying data to clipboard:', error);
                    }
                },
            },
            {
                type: 'item',
                label: 'CSV',
                onSelect: () => window.open(route('kapmb.setup-pmb.daftar-presenter.csv'), '_blank'),
            },
            {
                type: 'item',
                label: 'Print',
                onSelect: () => {
                    const printWindow = window.open(route('kapmb.setup-pmb.daftar-presenter.print'), '_blank');
                    if (printWindow) {
                        printWindow.onload = () => {
                            printWindow.print();
                        };
                    }
                },
            },
            {
                type: 'item',
                label: 'PDF',
                onSelect: () => window.open(route('kapmb.setup-pmb.daftar-presenter.pdf'), '_blank'),
            },
            {
                type: 'item',
                label: 'Excel',
                onSelect: () => window.open(route('kapmb.setup-pmb.daftar-presenter.excel'), '_blank'),
            },
        ],
    },
];

const Index = () => {
    const { presenters, currentPage, perPage, kampusList } = usePage<IndexProps>().props;
    const [open, setOpen] = useState<boolean>(false);
    const [editingPresenter, setEditingPresenter] = useState<DataPresenterDto | null>(null);
    const [localErrors, setLocalErrors] = useState<{ [key: string]: string }>({});

    const { data, setData, post, put, processing, errors, reset } = useForm<InputData>({
        kode: '',
        nama: '',
        kampus_id: 0,
        status: false,
    });

    const paginationData = mapPaginationData(presenters);

    // Reset error saat modal dibuka/tutup
    const handleOpenModalForCreate = () => {
        setEditingPresenter(null);
        reset();
        setOpen(true);
        setData({ kode: '', nama: '', kampus_id: 0, status: false });
        setLocalErrors({});
    };

    const permissions = usePermissionsMap([
        'kapmb.setup-pmb.daftar-presenter.create',
        'kapmb.setup-pmb.daftar-presenter.update',
        'kapmb.setup-pmb.daftar-presenter.delete',
    ]);

    const handleEditPresenter = (presenter: DataPresenterDto) => {
        setEditingPresenter(presenter);
        setData({
            kode: presenter.kode,
            nama: presenter.nama,
            kampus_id: presenter.kampus_id,
            status: presenter.status,
        });
        setOpen(true);
        setLocalErrors({});
        document.body.style.pointerEvents = '';
    };

    const handleClose = () => {
        setOpen(false);
        reset();
        setEditingPresenter(null);
        setData({ kode: '', nama: '', kampus_id: 0, status: true });
        setLocalErrors({});
        // setIsDelete(false);
        document.body.style.pointerEvents = '';
    };

    // Validasi frontend sebelum submit
    const validate = () => {
        const errs: { [key: string]: string } = {};
        if (!data.kode.trim()) errs.kode = 'Kode wajib diisi';
        if (!data.nama.trim()) errs.nama = 'Nama wajib diisi';
        if (!data.kampus_id || data.kampus_id <= 0) errs.kampus_id = 'Kampus wajib dipilih';
        return errs;
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const errs = validate();
        setLocalErrors(errs);
        if (Object.keys(errs).length > 0) return;
        const options = {
            onSuccess: () => {
                toast.success(editingPresenter ? 'Presenter berhasil diupdate.' : 'Presenter berhasil ditambahkan.', {
                    duration: 2000,
                    position: 'top-right',
                });
                handleClose();
            },
            onError: () => {
                toast.error('Gagal menyimpan data. Periksa input Anda.', {
                    duration: 2000,
                    position: 'top-right',
                });
            },
            preserveState: true,
        };

        if (editingPresenter) {
            put(route('kapmb.setup-pmb.daftar-presenter.update', editingPresenter.id), options);
        } else {
            post(route('kapmb.setup-pmb.daftar-presenter.store'), options);
        }
    };

    return (
        <div className="bg-background">
            <Head title="Daftar Presenter" />
            <div className="w-full">
                <Header title="Daftar Presenter" subtitle="Kelola daftar presenter untuk PMB">
                    {permissions['kapmb.setup-pmb.daftar-presenter.create'] && (
                        <Button variant="outline" onClick={handleOpenModalForCreate} className="mb-4">
                            <PlusCircle size={16} /> Tambah Presenter
                        </Button>
                    )}
                </Header>
                <div className="p-6">
                    <SetupPmbTabs />
                </div>
                <Card className="m-4">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Gelombang PMB</CardTitle>
                            <div>
                                <DynamicDropdown items={menuCetakLaporan} size="sm" triggerLabel="Cetak Laporan" align="end" />
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <TableFilter
                            withFilterPage={true}
                            currentPage={currentPage}
                            perPage={perPage}
                            url={route('kapmb.setup-pmb.daftar-presenter.index')}
                            placeholder="Cari Gelombang PMB..."
                        />
                        <TableCard className="mt-6">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Kode</TableHead>
                                        <TableHead>Nama</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Aksi</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {presenters.data.length === 0 ? (
                                        <TableEmpty colSpan={4} message="Data tidak ditemukan." />
                                    ) : (
                                        presenters.data.map((presenter) => (
                                            <TableRow key={presenter.id}>
                                                <TableCell>{presenter.kode}</TableCell>
                                                <TableCell>{presenter.nama}</TableCell>
                                                <TableCell>
                                                    <Badge
                                                        variant={presenter.status ? 'default' : 'secondary'}
                                                        className={`font-medium ${presenter.status ? 'bg-green-500 text-white hover:bg-green-600' : 'bg-gray-100 text-gray-700'}`}
                                                    >
                                                        {presenter.status ? 'Aktif' : 'Nonaktif'}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>
                                                    {permissions['kapmb.setup-pmb.daftar-presenter.update'] && (
                                                        <ActionButton
                                                            permissionPrefix="kapmb.setup-pmb.daftar-presenter"
                                                            isModal={true}
                                                            actionEdit={() => handleEditPresenter(presenter)}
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
                    </CardContent>
                </Card>
            </div>

            <Dialog open={open} onOpenChange={handleClose}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>{editingPresenter ? 'Edit Presenter' : 'Tambah Presenter'}</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="kode">Kode</Label>
                            <Input
                                id="kode"
                                value={data.kode}
                                onChange={(e) => setData('kode', e.target.value)}
                                placeholder="Masukkan kode presenter"
                                className={errors.kode || localErrors.kode ? 'border-red-500' : ''}
                            />
                            {(errors.kode || localErrors.kode) && <p className="text-sm text-red-500">{errors.kode || localErrors.kode}</p>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="nama">Nama</Label>
                            <Input
                                id="nama"
                                value={data.nama}
                                onChange={(e) => setData('nama', e.target.value)}
                                placeholder="Masukkan nama presenter"
                                className={errors.nama || localErrors.nama ? 'border-red-500' : ''}
                            />
                            {(errors.nama || localErrors.nama) && <p className="text-sm text-red-500">{errors.nama || localErrors.nama}</p>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="kampus">Kampus</Label>
                            <Select
                                value={data.kampus_id > 0 ? data.kampus_id.toString() : ''}
                                onValueChange={(value) => setData('kampus_id', Number(value))}
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Pilih Kampus" />
                                </SelectTrigger>
                                <SelectContent>
                                    {kampusList.map((kampus) => (
                                        <SelectItem key={kampus.id} value={kampus.id.toString()}>
                                            {kampus.nama}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {(errors.kampus_id || localErrors.kampus_id) && (
                                <p className="text-sm text-red-500">{errors.kampus_id || localErrors.kampus_id}</p>
                            )}
                        </div>
                        <div className="flex items-center space-x-2">
                            <Label htmlFor="status">Status</Label>
                            <Switch id="status" checked={data.status} onCheckedChange={(checked) => setData('status', checked)} />
                            <Label htmlFor="status">{data.status ? 'Aktif' : 'Nonaktif  '}</Label>
                            {errors.status && <p className="text-sm text-red-500">{errors.status}</p>}
                        </div>
                        <div className="flex justify-end space-x-2 pt-4">
                            <Button type="button" variant="outline" onClick={handleClose} disabled={processing}>
                                Batal
                            </Button>
                            <Button type="submit" disabled={processing}>
                                {processing ? (editingPresenter ? 'Mengupdate...' : 'Menyimpan...') : editingPresenter ? 'Update' : 'Simpan'}
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default Index;
Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
