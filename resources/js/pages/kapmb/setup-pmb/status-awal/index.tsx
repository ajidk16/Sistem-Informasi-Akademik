import { ActionButton } from '@/components/action-button';
import { Header } from '@/components/header';
import PagePagination from '@/components/page-pagination';
import { DynamicDropdown, MenuNode } from '@/components/shared/dynamic-dropdown';
import { statusBadge } from '@/components/shared/status-badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Table, TableBody, TableCard, TableCell, TableEmpty, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { StatusAwalDto, StatusAwalProps } from '@/types/kapmb/setup-pmb/status-awal';
import { mapPaginationData, usePermissionsMap } from '@/utils';
import { Head, useForm, usePage } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import SetupPmbTabs from '../tabs';
import api from '@/lib/clients/api';

type InputStatusAwal = {
    id: number;
    kode: string;
    nama: string;
    status: boolean;
    catatan: string;
};

const menuCetakLaporan: MenuNode[] = [
    {
        type: 'group',
        items: [
            {
                type: 'item',
                label: 'Copy',
                onSelect: async () => {
                    try {
                        const response = await api.get(route('kapmb.setup-pmb.status-awal.copy'));
                        await navigator.clipboard.writeText(JSON.stringify(response.data));

                        toast.success('Status Awal berhasil disalin');
                    } catch (error) {
                        toast.error('Gagal copy data ke clipboard');
                        console.error('Error copying data to clipboard:', error);
                    }
                },
            },
            {
                type: 'item',
                label: 'CSV',
                onSelect: () => window.open(route('kapmb.setup-pmb.status-awal.csv'), '_blank'),
            },
            {
                type: 'item',
                label: 'Print',
                onSelect: () => {
                    const printWindow = window.open(route('kapmb.setup-pmb.status-awal.print'), '_blank');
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
                onSelect: () => window.open(route('kapmb.setup-pmb.status-awal.pdf'), '_blank'),
            },
            {
                type: 'item',
                label: 'Excel',
                onSelect: () => window.open(route('kapmb.setup-pmb.status-awal.excel'), '_blank'),
            },
        ],
    },
];

const Index = () => {
    const [open, setOpen] = useState(false);
    const { statusAwal, currentPage, perPage } = usePage<StatusAwalProps>().props;

    const { data, setData, post, put, processing, errors, reset } = useForm<InputStatusAwal>({
        id: 0,
        kode: '',
        nama: '',
        status: false as boolean,
        catatan: '',
    });

    const paginationData = mapPaginationData(statusAwal);

    const handleDelete = (item: StatusAwalDto) => {
        setData('id', item.id);
        document.body.style.pointerEvents = '';
    };

    const onHandleClose = () => {
        setData({
            id: 0,
            kode: '',
            nama: '',
            status: false,
            catatan: '',
        });
        setOpen(false);
        reset();
    };

    const handleUpdate = (item: StatusAwalDto) => {
        setOpen(true);
        setData({
            id: item.id,
            kode: item.kode || '',
            nama: item.nama,
            status: !!item.status,
            catatan: item.catatan || '',
        });
        document.body.style.pointerEvents = '';
    };

    const permissions = usePermissionsMap([
        'kapmb.setup-pmb.status-awal.create',
        'kapmb.setup-pmb.status-awal.update',
        'kapmb.setup-pmb.status-awal.delete',
    ]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const options = {
            onSuccess: () => {
                toast.success(data.id ? 'Status awal berhasil diperbarui.' : 'Status awal berhasil ditambahkan.');
                onHandleClose();
            },
            preserveScroll: true,
            preserveState: true,
        };

        if (data.id) {
            put(route('kapmb.setup-pmb.status-awal.update', data.id), options);
        } else {
            post(route('kapmb.setup-pmb.status-awal.store'), options);
        }
    };

    return (
        <div className="min-h-screen bg-background">
            <Head title="Setup Status Awal" />
            <div className="w-full">
                <Header title="Setup Status Awal" subtitle="Manage the prerequisites for admission forms">
                    {permissions['kapmb.setup-pmb.status-awal.create'] && (
                        <Button variant="primary" className="mb-4 cursor-pointer" onClick={() => setOpen(true)}>
                            <Plus size={16} /> Tambah Status Awal
                        </Button>
                    )}
                </Header>
                <div className="p-6">
                    <SetupPmbTabs />
                </div>
                <Card className="m-4">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Status Awal</CardTitle>
                            <div>
                                <DynamicDropdown items={menuCetakLaporan} size="sm" triggerLabel="Cetak Laporan" align="end" />
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <TableFilter
                            placeholder="Cari statusAwal formulir..."
                            withFilterPage
                            currentPage={currentPage}
                            perPage={perPage}
                            url={route('kapmb.setup-pmb.status-awal.index')}
                        />
                        <TableCard className="mt-6">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>No</TableHead>
                                        <TableHead>Kode</TableHead>
                                        <TableHead>Nama</TableHead>
                                        <TableHead>Catatan</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Aksi</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {statusAwal.data.length === 0 ? (
                                        <TableEmpty colSpan={6} message="Tidak ada data status awal yang ditemukan." />
                                    ) : (
                                        statusAwal.data.map((item, idx) => (
                                            <TableRow key={item.id}>
                                                <TableCell>{idx + 1 + (currentPage - 1) * perPage}</TableCell>
                                                <TableCell>{item.kode || '-'}</TableCell>
                                                <TableCell>{item.nama}</TableCell>
                                                <TableCell>{item.catatan || '-'}</TableCell>
                                                <TableCell>{statusBadge(item.status, 'Aktif', 'Tidak Aktif')}</TableCell>
                                                <TableCell>
                                                    {(permissions['kapmb.setup-pmb.status-awal.update'] ||
                                                        permissions['kapmb.setup-pmb.status-awal.delete']) && (
                                                        <ActionButton
                                                            permissionPrefix="kapmb.setup-pmb.status-awal"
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
                    </CardContent>
                </Card>
            </div>

            <Dialog open={open} onOpenChange={onHandleClose}>
                <DialogContent className="sm:max-w-xl">
                    <DialogHeader>
                        <DialogTitle>{data.id ? 'Edit' : 'Tambah'} Status Awal</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleSubmit}>
                        <div className="grid gap-4">
                            <div className="space-y-4">
                                <Label htmlFor="kode">Kode</Label>
                                <Input
                                    id="kode"
                                    name="kode"
                                    value={data.kode}
                                    onChange={(e) => setData('kode', e.target.value)}
                                    placeholder="Masukkan kode statusAwal formulir"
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
                                    placeholder="Masukkan nama statusAwal formulir"
                                />
                                {errors.nama && <p className="text-sm text-red-500">{errors.nama}</p>}
                            </div>
                            <div className="space-y-4">
                                <Label htmlFor="catatan">Keterangan</Label>
                                <Input
                                    id="catatan"
                                    name="catatan"
                                    value={data.catatan}
                                    onChange={(e) => setData('catatan', e.target.value)}
                                    placeholder="Masukkan catatan (opsional)"
                                />
                                {errors.catatan && <p className="text-sm text-red-500">{errors.catatan}</p>}
                            </div>
                            <div className="flex items-center space-x-4">
                                <Label htmlFor="status">Status</Label>
                                <Switch id="status" checked={data.status} onCheckedChange={(checked) => setData('status', checked)} />
                                <Label htmlFor="status">{data.status ? 'Aktif' : 'Tidak Aktif'}</Label>
                            </div>
                        </div>
                        <div className="mt-4 flex justify-end">
                            <Button type="button" variant="secondary" onClick={onHandleClose} disabled={processing}>
                                Batal
                            </Button>
                            <Button type="submit" variant="primary" className="ml-2" disabled={processing}>
                                {data.id ? 'Perbarui' : 'Simpan'}
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
