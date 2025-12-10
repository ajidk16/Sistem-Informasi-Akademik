import { ActionButton } from '@/components/action-button';
import { Header } from '@/components/header';
import PagePagination from '@/components/page-pagination';
import DynamicDropdown, { MenuNode } from '@/components/shared/dynamic-dropdown';
import { Field } from '@/components/shared/field';
import { statusBadge } from '@/components/shared/status-badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Switch } from '@/components/ui/switch';
import { Table, TableBody, TableCard, TableCell, TableEmpty, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import api from '@/lib/clients/api';
import { PmbGradeDto, PmbGradeProps } from '@/types/kapmb/pmb-grade';
import { mapPaginationData, usePermissionsMap } from '@/utils';
import { Head, useForm, usePage } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import SetupPmbTabs from '../tabs';

const menuCetakLaporan: MenuNode[] = [
    {
        type: 'group',
        items: [
            {
                type: 'item',
                label: 'Copy',
                onSelect: async () => {
                    try {
                        const response = await api.get(route('kapmb.setup-pmb.grades.copy'));
                        await navigator.clipboard.writeText(JSON.stringify(response.data));

                        toast.success('PMB Grade berhasil disalin');
                    } catch (error) {
                        toast.error('Gagal copy data ke clipboard');
                        console.error('Error copying data to clipboard:', error);
                    }
                },
            },
            {
                type: 'item',
                label: 'CSV',
                onSelect: () => window.open(route('kapmb.setup-pmb.grades.csv'), '_blank'),
            },
            {
                type: 'item',
                label: 'Print',
                onSelect: () => {
                    const printWindow = window.open(route('kapmb.setup-pmb.grades.print'), '_blank');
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
                onSelect: () => window.open(route('kapmb.setup-pmb.grades.pdf'), '_blank'),
            },
            {
                type: 'item',
                label: 'Excel',
                onSelect: () => window.open(route('kapmb.setup-pmb.grades.excel'), '_blank'),
            },
        ],
    },
];

const Index = () => {
    const [open, setOpen] = useState(false);
    const { grades, currentPage, perPage } = usePage<PmbGradeProps>().props;
    const { data, setData, post, put, processing, errors, reset } = useForm({
        id: null as number | null,
        kode: '',
        grade: '',
        nilai_ujian_minimum: 0,
        nilai_ujian_maximum: 0,
        status: false as boolean,
        catatan: '',
    });

    const paginationData = mapPaginationData(grades);

    const permissions = usePermissionsMap(['kapmb.setup-pmb.grades.create', 'kapmb.setup-pmb.grades.update', 'kapmb.setup-pmb.grades.delete']);

    const handleDelete = (item: PmbGradeDto) => {
        setData('id', item.id);
        document.body.style.pointerEvents = '';
    };

    const onHandleClose = () => {
        setData({
            id: null,
            kode: '',
            grade: '',
            nilai_ujian_minimum: 0,
            nilai_ujian_maximum: 0,
            status: false,
            catatan: '',
        });
        setOpen(false);
        reset();

        document.body.style.pointerEvents = '';
    };

    const handleUpdate = (item: PmbGradeDto) => {
        setOpen(true);
        setData({
            id: item.id,
            kode: item.kode || '',
            grade: item.grade || '',
            nilai_ujian_minimum: item.nilai_ujian_minimum || 0,
            nilai_ujian_maximum: item.nilai_ujian_maximum || 0,
            status: !!item.status,
            catatan: item.catatan || '',
        });
        document.body.style.pointerEvents = '';
    };

    const options = {
        onSuccess: () => {
            toast.success(data.id ? 'Pmb Grades berhasil diperbarui.' : 'Pmb Grades berhasil ditambahkan.');
            onHandleClose();
        },
        preserveState: true,
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (data.id) {
            put(route('kapmb.setup-pmb.grades.update', data.id), options);
        } else {
            post(route('kapmb.setup-pmb.grades.store'), options);
        }
    };

    return (
        <div className="min-h-screen bg-background">
            <Head title="Setup Pmb Grades" />
            <div className="w-full">
                <Header title="Setup Pmb Grades" subtitle="Manage the prerequisites for admission forms">
                    {permissions['kapmb.setup-pmb.grades.create'] && (
                        <Button variant="primary" className="mb-4" onClick={() => setOpen(true)}>
                            <Plus size={16} /> Tambah Pmb Grades
                        </Button>
                    )}
                </Header>
                <div className="p-4">
                    <SetupPmbTabs />
                </div>
                <Card className="m-4">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>PMB Grade</CardTitle>
                            <div>
                                <DynamicDropdown items={menuCetakLaporan} size="sm" triggerLabel="Cetak Laporan" align="end" />
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <TableFilter
                            placeholder="Cari grades formulir..."
                            withFilterPage
                            currentPage={currentPage}
                            perPage={perPage}
                            url={route('kapmb.setup-pmb.grades.index')}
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
                                    {grades.data.length === 0 ? (
                                        <TableEmpty colSpan={6} message="Tidak ada data grades formulir." />
                                    ) : (
                                        grades.data.map((item, idx) => (
                                            <TableRow key={item.id}>
                                                <TableCell>{idx + 1 + (currentPage - 1) * perPage}</TableCell>
                                                <TableCell>{item.kode || '-'}</TableCell>
                                                <TableCell>{item.grade}</TableCell>
                                                <TableCell>{item.catatan || '-'}</TableCell>
                                                <TableCell>{statusBadge(item.status, 'Aktif', 'Tidak Aktif')}</TableCell>
                                                <TableCell>
                                                    {(permissions['kapmb.setup-pmb.grades.update'] ||
                                                        permissions['kapmb.setup-pmb.grades.delete']) && (
                                                        <ActionButton
                                                            isModal={true}
                                                            permissionPrefix="kapmb.setup-pmb.grades"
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
                        <DialogTitle>{data.id ? 'Edit' : 'Tambah'} Pmb Grades</DialogTitle>
                    </DialogHeader>
                    <ScrollArea className="h-[70svh]">
                        <form onSubmit={handleSubmit}>
                            <div className="grid gap-4">
                                <div className="space-y-4">
                                    <Label htmlFor="kode">Kode</Label>
                                    <Input
                                        id="kode"
                                        name="kode"
                                        value={data.kode}
                                        onChange={(e) => setData('kode', e.target.value)}
                                        placeholder="Masukkan kode grades formulir"
                                    />
                                    {errors.kode && <p className="text-sm text-red-500">{errors.kode}</p>}
                                </div>
                                <div className="space-y-4">
                                    <Label htmlFor="grade">Nama</Label>
                                    <Input
                                        id="grade"
                                        name="grade"
                                        value={data.grade}
                                        onChange={(e) => setData('grade', e.target.value)}
                                        placeholder="Masukkan grade grades formulir"
                                    />
                                    {errors.grade && <p className="text-sm text-red-500">{errors.grade}</p>}
                                </div>
                                <div className="space-y-4">
                                    <Label htmlFor="nilai_ujian_minimum">Nilai Ujian Minimum</Label>
                                    <Input
                                        id="nilai_ujian_minimum"
                                        name="nilai_ujian_minimum"
                                        type="number"
                                        value={data.nilai_ujian_minimum}
                                        onChange={(e) => setData('nilai_ujian_minimum', Number(e.target.value))}
                                        placeholder="Masukkan nilai ujian minimum"
                                    />
                                    {errors.nilai_ujian_minimum && <p className="text-sm text-red-500">{errors.nilai_ujian_minimum}</p>}
                                </div>
                                <div className="space-y-4">
                                    <Label htmlFor="nilai_ujian_maximum">Nilai Ujian Maksimum</Label>
                                    <Input
                                        id="nilai_ujian_maximum"
                                        name="nilai_ujian_maximum"
                                        type="number"
                                        value={data.nilai_ujian_maximum}
                                        onChange={(e) => setData('nilai_ujian_maximum', Number(e.target.value))}
                                        placeholder="Masukkan nilai ujian maksimum"
                                    />
                                    {errors.nilai_ujian_maximum && <p className="text-sm text-red-500">{errors.nilai_ujian_maximum}</p>}
                                </div>
                                <Field
                                    label="Keterangan"
                                    placeholder="Masukkan catatan (opsional)"
                                    name="catatan"
                                    value={data.catatan}
                                    setValue={(value) => setData('catatan', value)}
                                />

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
                    </ScrollArea>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
