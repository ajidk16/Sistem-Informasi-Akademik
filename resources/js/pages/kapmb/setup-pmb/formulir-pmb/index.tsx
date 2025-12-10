import { ActionButton } from '@/components/action-button';
import { Header } from '@/components/header';
import DynamicDropdown, { MenuNode } from '@/components/shared/dynamic-dropdown';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Table, TableBody, TableCard, TableCell, TableEmpty, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import api from '@/lib/clients/api';
import { GelombangPmbDto } from '@/types/kapmb/gelombang';
import { FormulirPmb, FormulirPmbLink, SyaratJson } from '@/types/kapmb/setup-pmb/formulir-pmb';
import { PageProps } from '@/types/master-data';
import { Jenjang } from '@/types/master-data/jenjang';
import { Program } from '@/types/master-data/program';
import { formatCurrencyInput, formatNumberInput, formatRupiah, usePermissionsMap } from '@/utils';
import { showSwal } from '@/utils/swal';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import React, { useState } from 'react';
import { toast } from 'sonner';
import SetupPmbTabs from '../tabs';

interface IndexProps extends PageProps {
    formulirPmb: {
        data: FormulirPmb[];
        syarat: SyaratJson;
        links: FormulirPmbLink[];
        current_page: number;
        per_page: number;
    };
    currentPage: number;
    perPage: number;
    jenjang: Jenjang[];
    program: Program[];
    gelombang: GelombangPmbDto[];
}

const menuCetakLaporan: MenuNode[] = [
    {
        type: 'group',
        items: [
            {
                type: 'item',
                label: 'Copy',
                onSelect: async () => {
                    try {
                        const response = await api.get(route('kapmb.setup-pmb.formulir-pmb.copy'));
                        await navigator.clipboard.writeText(JSON.stringify(response.data));

                        toast.success('Formulir PMB berhasil disalin');
                    } catch (error) {
                        toast.error('Gagal copy data ke clipboard');
                        console.error('Error copying data to clipboard:', error);
                    }
                },
            },
            {
                type: 'item',
                label: 'CSV',
                onSelect: () => window.open(route('kapmb.setup-pmb.formulir-pmb.csv'), '_blank'),
            },
            {
                type: 'item',
                label: 'Print',
                onSelect: () => {
                    const printWindow = window.open(route('kapmb.setup-pmb.formulir-pmb.print'), '_blank');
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
                onSelect: () => window.open(route('kapmb.setup-pmb.formulir-pmb.pdf'), '_blank'),
            },
            {
                type: 'item',
                label: 'Excel',
                onSelect: () => window.open(route('kapmb.setup-pmb.formulir-pmb.excel'), '_blank'),
            },
        ],
    },
];

const Index = () => {
    const [open, setOpen] = useState(false);

    const { formulirPmb, jenjang, program, gelombang, currentPage, perPage } = usePage<IndexProps>().props;
    // The following is correct usage.
    const { data, setData, post, transform, processing, errors, reset } = useForm({
        id: null as number | null,
        nama: '',
        jumlah_pilihan: 1,
        harga: '0',
        usm: false as boolean,
        wawancara: false as boolean,
        prasyarat: false as boolean,
        status: false as boolean,
        gelombang_id: 0,
        jenjang_id: 0,
        program_id: 0,
        keterangan: '',
        syarat: {
            ijazah: false,
            foto: false,
            nilaiUAN: '',
            nilaiUAN_checked: false,
            identitas: false,
            kk: false,
            materai: false,
            biaya: false,
            akta: false,
        },
    });

    const permissions = usePermissionsMap([
        'kapmb.setup-pmb.formulir-pmb.create',
        'kapmb.setup-pmb.formulir-pmb.update',
        'kapmb.setup-pmb.formulir-pmb.delete',
    ]);

    const handleDelete = (item: FormulirPmb) => {
        if (confirm('Apakah Anda yakin ingin menghapus formulir PMB ini?')) {
            router.delete(route('kapmb.setup-pmb.formulir-pmb.destroy', item.id));
        }
    };

    const onHandleClose = () => {
        setData({
            id: null,
            nama: '',
            jumlah_pilihan: 1,
            harga: '0',
            usm: false as boolean,
            wawancara: false as boolean,
            prasyarat: false as boolean,
            status: false as boolean,
            gelombang_id: 0,
            jenjang_id: 0,
            program_id: 0,
            keterangan: '',
            syarat: {
                ijazah: false,
                foto: false,
                nilaiUAN_checked: false,
                nilaiUAN: '',
                identitas: false,
                kk: false,
                materai: false,
                biaya: false,
                akta: false,
            },
        });
        setOpen(false);
        reset();
    };

    const handleUpdate = (item: FormulirPmb) => {
        let syaratObj;
        if (typeof item.syarat === 'string') {
            syaratObj = JSON.parse(item.syarat);
        } else {
            syaratObj = {};
        }
        setData({
            id: item.id,
            nama: item.nama,
            jumlah_pilihan: item.jumlah_pilihan,
            harga: item.harga,
            usm: item.usm,
            wawancara: item.wawancara,
            prasyarat: item.prasyarat,
            status: item.status,
            gelombang_id: item.gelombang_id,
            jenjang_id: item.jenjang_id,
            program_id: item.program_id,
            keterangan: item.keterangan || '',
            syarat: {
                // fallback default jika field tidak ada
                ijazah: syaratObj.ijazah ? syaratObj.ijazah : false,
                foto: syaratObj.foto ? syaratObj.foto : false,
                nilaiUAN_checked: syaratObj.nilaiUAN_checked ?? false,
                nilaiUAN: syaratObj.nilaiUAN ?? '',
                identitas: syaratObj.identitas ?? false,
                kk: syaratObj.kk ?? false,
                materai: syaratObj.materai ?? false,
                biaya: syaratObj.biaya ?? false,
                akta: syaratObj.akta ?? false,
            },
        });
        setOpen(true);
        document.body.style.pointerEvents = '';
    };

    const syaratList = [
        { key: 'ijazah', label: 'Ijazah Legalisir Asli' },
        { key: 'foto', label: 'Foto Warna 2x3' },
        { key: 'nilaiUAN', label: 'Nilai UAN Minimum', type: 'input' },
        { key: 'identitas', label: 'Foto Copy Identitas' },
        { key: 'kk', label: 'Foto Copy KK' },
        { key: 'materai', label: 'Materai Rp6000' },
        { key: 'biaya', label: 'Biaya Pendaftaran' },
        { key: 'akta', label: 'Foto Copy Akta Kelahiran' },
    ];

    const handleCheckboxChange = (key: string, checked: boolean) => {
        if (key === 'nilaiUAN') {
            setData((prev) => ({
                ...prev,
                syarat: {
                    ...prev.syarat,
                    nilaiUAN_checked: checked,
                    nilaiUAN: checked ? prev.syarat.nilaiUAN : '',
                },
            }));
        } else {
            setData((prev) => ({
                ...prev,
                syarat: { ...prev.syarat, [key]: checked },
            }));
        }
    };
    const handleNilaiUANChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        // Hanya angka, tanpa leading zero
        const val = formatNumberInput(e.target.value);
        setData((prev) => ({
            ...prev,
            syarat: { ...prev.syarat, nilaiUAN: val },
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        transform((data) => ({
            ...data,
            _method: data.id ? 'put' : 'post',
        }));

        const url = data.id ? route('kapmb.setup-pmb.formulir-pmb.update', data.id) : route('kapmb.setup-pmb.formulir-pmb.store');

        post(url, {
            onSuccess: () => {
                setOpen(false);

                showSwal({
                    title: 'Berhasil',
                    text: `${data.id ? 'Data Berhasil diperbarui' : 'Data Berhasil  dibuat'}`,
                    icon: 'success',
                    showConfirmButton: false,
                    timer: 1500,
                });
            },
        });
    };

    return (
        <div className="min-h-screen bg-background">
            <Head title="Setup Formulir PMB" />
            <div className="w-full">
                <Header title="Setup Formulir PMB" subtitle="Manage the prerequisites for admission forms">
                    <Button variant="primary" className="mb-4" onClick={() => setOpen(true)}>
                        <Plus size={16} /> Tambah Formulir PMB
                    </Button>
                </Header>
                <div className="p-4">
                    <SetupPmbTabs />
                </div>
                <Card className="m-4">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle> Formulir PMB</CardTitle>
                            <div>
                                <DynamicDropdown items={menuCetakLaporan} size="sm" triggerLabel="Cetak Laporan" align="end" />
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <TableFilter
                            placeholder="Cari formulir PMB..."
                            withFilterPage
                            currentPage={currentPage}
                            perPage={perPage}
                            url={route('kapmb.setup-pmb.formulir-pmb.index')}
                        />
                        <TableCard className="mt-6">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>No</TableHead>
                                        <TableHead>Formulir</TableHead>
                                        <TableHead>Pilihan</TableHead>
                                        <TableHead>Harga</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Aksi</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {formulirPmb.data.length === 0 ? (
                                        <TableEmpty colSpan={6} message="Tidak ada data formulir PMB" />
                                    ) : (
                                        formulirPmb.data.map((item, idx) => (
                                            <TableRow key={item.id}>
                                                <TableCell>{idx + 1 + (currentPage - 1) * perPage}</TableCell>
                                                <TableCell>{item.nama}</TableCell>
                                                <TableCell>{item.jumlah_pilihan}</TableCell>
                                                <TableCell>{formatRupiah(item.harga)}</TableCell>
                                                <TableCell>{item.status == true ? 'Aktif' : 'Tidak Aktif'}</TableCell>
                                                <TableCell>
                                                    {(permissions['kapmb.setup-pmb.formulir-pmb.update'] ||
                                                        permissions['kapmb.setup-pmb.formulir-pmb.delete']) && (
                                                        <ActionButton
                                                            permissionPrefix="kapmb.setup-pmb.formulir-pmb"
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
                    </CardContent>
                </Card>
            </div>
            <Dialog open={open} onOpenChange={onHandleClose}>
                <DialogContent className="sm:max-w-xl">
                    <DialogHeader>
                        <DialogTitle>{data.id ? 'Edit' : 'Tambah'} Formulir PMB</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleSubmit}>
                        <div className="py-4">
                            <div className="mb-4">
                                <Label htmlFor="gelombang_id">Gelombang</Label>
                                <Select
                                    value={data.gelombang_id ? String(data.gelombang_id) : ''}
                                    onValueChange={(value) => setData('gelombang_id', Number(value))}
                                >
                                    <SelectTrigger className="mt-1">
                                        <SelectValue placeholder="Pilih Gelombang" />
                                    </SelectTrigger>
                                    composer
                                    <SelectContent>
                                        {gelombang.map((gelombang: GelombangPmbDto) => (
                                            <SelectItem key={gelombang.id} value={String(gelombang.id)}>
                                                {gelombang.kode + ' - ' + gelombang.nama}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.gelombang_id && <p className="mt-1 text-sm text-red-500">{errors.gelombang_id}</p>}
                            </div>
                            <div className="mb-4">
                                <Label htmlFor="nama">Nama</Label>
                                <Input
                                    id="nama"
                                    name="nama"
                                    value={data.nama}
                                    onChange={(e) => setData('nama', e.target.value)}
                                    placeholder="Masukkan nama formulir PMB"
                                />
                                {errors.nama && <p className="text-sm text-red-500">{errors.nama}</p>}
                            </div>

                            <div className="flex flex-col gap-2 md:col-span-2 md:flex-row">
                                <div className="flex flex-1 flex-col gap-2">
                                    <Label htmlFor="nama">Jumlah Pilihan </Label>
                                    <Select value={String(data.jumlah_pilihan)} onValueChange={(v) => setData('jumlah_pilihan', Number(v))}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Pilih Jumlah Pilihan" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem key={1} value={String(1)}>
                                                1
                                            </SelectItem>
                                            <SelectItem key={2} value={String(2)}>
                                                2
                                            </SelectItem>
                                            <SelectItem key={3} value={String(3)}>
                                                3
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <span className="text-xs text-gray-500">(berapa jumlah pilihan jurusan untuk cama)</span>
                                    <p className="text-xs text-red-500">{errors.jumlah_pilihan}</p>
                                </div>
                                <div className="flex flex-1 flex-col gap-2">
                                    <Label htmlFor="harga">Harga</Label>
                                    <Input
                                        id="harga"
                                        name="harga"
                                        value={formatCurrencyInput(data.harga)}
                                        onChange={(e) => setData('harga', formatNumberInput(e.target.value))}
                                        placeholder="Masukkan harga formulir PMB"
                                    />
                                    <p className="text-xs text-red-500">{errors.harga}</p>
                                </div>
                            </div>
                            <div className="mb-4 flex flex-col gap-2 md:col-span-2 md:flex-row">
                                <div className="flex flex-1 flex-col gap-2">
                                    <Label htmlFor="jenjang_id">Jenjang</Label>
                                    <Select
                                        value={data.jenjang_id ? String(data.jenjang_id) : ''}
                                        onValueChange={(value) => setData('jenjang_id', Number(value))}
                                    >
                                        <SelectTrigger className="mt-1">
                                            <SelectValue placeholder="Pilih Jenjang" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {jenjang && jenjang.length > 0 ? (
                                                jenjang.map((j) => (
                                                    <SelectItem key={j.id} value={String(j.id)}>
                                                        {j.kode + ' - ' + j.nama}
                                                    </SelectItem>
                                                ))
                                            ) : (
                                                <div className="px-2 py-1 text-gray-400">Data jenjang tidak tersedia</div>
                                            )}
                                        </SelectContent>
                                    </Select>
                                    {errors.jenjang_id && <p className="mt-1 text-sm text-red-500">{errors.jenjang_id}</p>}
                                </div>
                                <div className="flex flex-1 flex-col gap-2">
                                    <Label htmlFor="program_id">Program</Label>
                                    <Select
                                        value={data.program_id ? String(data.program_id) : ''}
                                        onValueChange={(value) => setData('program_id', Number(value))}
                                    >
                                        <SelectTrigger className="mt-1">
                                            <SelectValue placeholder="Pilih Prodi" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {program && program.length > 0 ? (
                                                program.map((p) => (
                                                    <SelectItem key={p.id} value={String(p.id)}>
                                                        {p.kode + ' - ' + p.nama}
                                                    </SelectItem>
                                                ))
                                            ) : (
                                                <div className="px-2 py-1 text-gray-400">Data prodi tidak tersedia</div>
                                            )}
                                        </SelectContent>
                                    </Select>
                                    {errors.program_id && <p className="mt-1 text-sm text-red-500">{errors.program_id}</p>}
                                </div>
                            </div>

                            <div className="mb-4 flex flex-col gap-2 md:col-span-2 md:flex-row">
                                <div className="flex flex-1 flex-col gap-2">
                                    <Label htmlFor="script">Ada USM</Label>
                                    <Switch id="usm" checked={data.usm} onCheckedChange={(checked) => setData('usm', checked)} />
                                    <p className="text-sm text-red-500">{errors.usm}</p>
                                </div>
                                <div className="flex flex-1 flex-col gap-2">
                                    <Label htmlFor="script">Ada Wawancara</Label>
                                    <Switch id="wawancara" checked={data.wawancara} onCheckedChange={(checked) => setData('wawancara', checked)} />
                                    <p className="text-sm text-red-500">{errors.wawancara}</p>
                                </div>
                                <div className="flex flex-1 flex-col gap-2">
                                    <Label htmlFor="script">Ada Prasyarat</Label>
                                    <Switch id="prasyarat" checked={data.prasyarat} onCheckedChange={(checked) => setData('prasyarat', checked)} />
                                    {/* SYARAT */}
                                    {data.prasyarat && (
                                        <div className="mt-2 rounded bg-gray-100 p-2">
                                            {syaratList.map((syarat) =>
                                                syarat.type === 'input' ? (
                                                    <div key={syarat.key} className="mb-1 flex items-center gap-2">
                                                        <Checkbox
                                                            id={`syarat-${syarat.key}`}
                                                            checked={!!data.syarat.nilaiUAN_checked}
                                                            onCheckedChange={(checked: boolean) => handleCheckboxChange(syarat.key, checked)}
                                                        />
                                                        <Label htmlFor={`syarat-${syarat.key}`}>{syarat.label}:</Label>
                                                        <input
                                                            type="number"
                                                            min={0}
                                                            placeholder="Nilai UAN"
                                                            className="ml-2 w-20 rounded border px-1 py-0.5"
                                                            value={data.syarat.nilaiUAN}
                                                            onChange={handleNilaiUANChange}
                                                            disabled={!data.syarat.nilaiUAN_checked}
                                                        />
                                                    </div>
                                                ) : (
                                                    <div key={syarat.key} className="mb-1 flex items-center gap-2">
                                                        <Checkbox
                                                            id={`syarat-${syarat.key}`}
                                                            checked={!!(data.syarat as Record<string, boolean | string>)[syarat.key]}
                                                            onCheckedChange={(checked: boolean) => handleCheckboxChange(syarat.key, checked)}
                                                        />
                                                        <Label htmlFor={`syarat-${syarat.key}`}>{syarat.label}</Label>
                                                    </div>
                                                ),
                                            )}
                                        </div>
                                    )}
                                    <p className="text-sm text-red-500">{errors.prasyarat}</p>
                                </div>
                            </div>
                            <div className="mb-4">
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
                                <Label htmlFor="status">Status</Label>
                                <Switch id="status" checked={data.status} onCheckedChange={(checked) => setData('status', checked)} />
                                <Label htmlFor="status">{data.status ? 'Aktif' : 'Tidak Aktif'}</Label>
                            </div>
                        </div>
                        <div className="mt-4 flex">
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
