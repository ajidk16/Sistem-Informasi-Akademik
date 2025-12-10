import { ActionButton } from '@/components/action-button';
import { Header } from '@/components/header';
import PagePagination from '@/components/page-pagination';
import DynamicDropdown, { MenuNode } from '@/components/shared/dynamic-dropdown';
import { statusBadge } from '@/components/shared/status-badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Table, TableBody, TableCard, TableCell, TableEmpty, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { InputPrasyaratFormulir, PrasyaratFormulirDto, PrasyaratFormulirProps } from '@/types/kapmb/prasyarat-formulir';
import { mapPaginationData, usePermissionsMap } from '@/utils';
import { Head, useForm, usePage } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { useState } from 'react';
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
                        const response = await api.get(route('kapmb.setup-pmb.prasyarat-formulir.copy'));
                        await navigator.clipboard.writeText(JSON.stringify(response.data));

                        toast.success('sumber informasi berhasil disalin ke clipboard');
                    } catch (error) {
                        toast.error('Gagal copy data ke clipboard');
                        console.error('Error copying data to clipboard:', error);
                    }
                },
            },
            {
                type: 'item',
                label: 'CSV',
                onSelect: () => window.open(route('kapmb.setup-pmb.prasyarat-formulir.csv'), '_blank'),
            },
            {
                type: 'item',
                label: 'Print',
                onSelect: () => {
                    const printWindow = window.open(route('kapmb.setup-pmb.prasyarat-formulir.print'), '_blank');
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
                onSelect: () => window.open(route('kapmb.setup-pmb.prasyarat-formulir.pdf'), '_blank'),
            },
            {
                type: 'item',
                label: 'Excel',
                onSelect: () => window.open(route('kapmb.setup-pmb.prasyarat-formulir.excel'), '_blank'),
            },
        ],
    },
];

const Index = () => {
    const [open, setOpen] = useState(false);
    const { prasyarat, currentPage, perPage } = usePage<PrasyaratFormulirProps>().props;

    const { data, setData, post, put, processing, errors, reset } = useForm<InputPrasyaratFormulir>({
        id: null,
        urutan: '',
        nama: '',
        status_ada_script: false,
        script: '',
        status: false,
        keterangan: '',
    });

    const handleDelete = (item: PrasyaratFormulirDto) => {
        setData('id', item.id);
        document.body.style.pointerEvents = '';
    };

    const permissions = usePermissionsMap([
        'kapmb.setup-pmb.prasyarat-formulir.create',
        'kapmb.setup-pmb.prasyarat-formulir.update',
        'kapmb.setup-pmb.prasyarat-formulir.delete',
        'kapmb.setup-pmb.prasyarat-formulir.view',
    ]);

    const onHandleClose = () => {
        setData({
            id: null,
            urutan: '',
            nama: '',
            status_ada_script: false,
            script: '',
            status: false,
            keterangan: '',
        });
        setOpen(false);
        reset();
    };

    const handleUpdate = (item: PrasyaratFormulirDto) => {
        setOpen(true);
        setData({
            id: item.id,
            urutan: item.urutan,
            nama: item.nama,
            status_ada_script: !!item.status_ada_script,
            script: item.script,
            status: !!item.status,
            keterangan: item.keterangan || '',
        });
        document.body.style.pointerEvents = '';
    };

    const options = {
        onSuccess: () => {
            toast.success(data.id ? 'Prasyarat formulir berhasil diperbarui.' : 'Prasyarat formulir berhasil ditambahkan.');
            onHandleClose();
        },
        preserveState: true,
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (data.id) {
            put(route('kapmb.setup-pmb.prasyarat-formulir.update', data.id), options);
        } else {
            post(route('kapmb.setup-pmb.prasyarat-formulir.store'), options);
        }
    };

    const paginationData = mapPaginationData(prasyarat);

    return (
        <div className="min-h-screen bg-background">
            <Head title="Setup Prasyarat Formulir" />
            <div className="w-full">
                <Header title="Setup Prasyarat Formulir" subtitle="Manage the prerequisites for admission forms">
                    {permissions['kapmb.setup-pmb.prasyarat-formulir.create'] && (
                        <Button variant="primary" onClick={() => setOpen(true)} className="flex items-center">
                            <Plus className="mr-2 h-4 w-4" /> Tambah Prasyarat Formulir
                        </Button>
                    )}
                </Header>
                <div className="p-4">
                    <SetupPmbTabs />
                </div>
                <Card className="m-4">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Prasyarat Formulir</CardTitle>
                            <div>
                                <DynamicDropdown items={menuCetakLaporan} size="sm" triggerLabel="Cetak Laporan" align="end" />
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <TableFilter
                            placeholder="Cari prasyarat formulir..."
                            withFilterPage
                            currentPage={currentPage}
                            perPage={perPage}
                            url={route('kapmb.setup-pmb.prasyarat-formulir.index')}
                        />
                        <TableCard className="mt-6">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>No</TableHead>
                                        <TableHead>Nama</TableHead>
                                        <TableHead>Script</TableHead>
                                        <TableHead>Keterangan</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Aksi</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {prasyarat.data.length === 0 ? (
                                        <TableEmpty colSpan={6} message="Tidak ada prasyarat formulir yang ditemukan." />
                                    ) : (
                                        prasyarat.data.map((item, idx) => (
                                            <TableRow key={item.id}>
                                                <TableCell>{idx + 1 + (currentPage - 1) * perPage}</TableCell>
                                                <TableCell>{item.nama}</TableCell>
                                                <TableCell>{statusBadge(item.status_ada_script, 'Ada', 'Tidak Ada')}</TableCell>
                                                <TableCell>{item.keterangan || '-'}</TableCell>
                                                <TableCell>{statusBadge(item.status, 'Aktif', 'Tidak Aktif')}</TableCell>
                                                <TableCell>
                                                    {(permissions['kapmb.setup-pmb.prasyarat-formulir.view'] ||
                                                        permissions['kapmb.setup-pmb.prasyarat-formulir.update']) && (
                                                        <ActionButton
                                                            permissionPrefix="kapmb.setup-pmb.prasyarat-formulir"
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
                        <DialogTitle>{data.id ? 'Edit' : 'Tambah'} Prasyarat Formulir</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleSubmit}>
                        <div className="grid gap-4">
                            <div className="space-y-4">
                                <Label htmlFor="urutan">Urutan</Label>
                                <Input
                                    id="urutan"
                                    name="urutan"
                                    value={data.urutan}
                                    onChange={(e) => setData('urutan', e.target.value)}
                                    placeholder="Masukkan urutan sumber informasi"
                                />
                                {errors.urutan && <p className="text-sm text-red-500">{errors.urutan}</p>}
                            </div>
                            <div className="space-y-4">
                                <Label htmlFor="nama">Nama</Label>
                                <Input
                                    id="nama"
                                    name="nama"
                                    value={data.nama}
                                    onChange={(e) => setData('nama', e.target.value)}
                                    placeholder="Masukkan nama prasyarat formulir"
                                />
                                {errors.nama && <p className="text-sm text-red-500">{errors.nama}</p>}
                            </div>
                            <div className="space-y-4">
                                <Label htmlFor="script">Script</Label>
                                <Input
                                    id="script"
                                    name="script"
                                    value={data.script}
                                    onChange={(e) => setData('script', e.target.value)}
                                    placeholder="Masukkan script (jika ada)"
                                />
                                {errors.script && <p className="text-sm text-red-500">{errors.script}</p>}
                            </div>
                            <div className="space-y-4">
                                <Label htmlFor="keterangan">Keterangan</Label>
                                <Input
                                    id="keterangan"
                                    name="keterangan"
                                    value={data.keterangan}
                                    onChange={(e) => setData('keterangan', e.target.value)}
                                    placeholder="Masukkan keterangan (opsional)"
                                />
                                {errors.keterangan && <p className="text-sm text-red-500">{errors.keterangan}</p>}
                            </div>
                            <div className="flex items-center space-x-4">
                                <Label htmlFor="status_ada_script">Status Ada Script</Label>
                                <Switch
                                    id="status_ada_script"
                                    checked={data.status_ada_script}
                                    onCheckedChange={(checked) => setData('status_ada_script', checked)}
                                />
                                <Label htmlFor="status_ada_script">{data.status_ada_script ? 'Ya' : 'Tidak Aktif'}</Label>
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
