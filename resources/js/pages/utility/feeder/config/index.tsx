import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCard,
    TableCell,
    TableEmpty,
    TableFilter,
    TableHead,
    TableHeader,
    TableRow
} from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { PageProps } from '@/types';
import { usePermissionsMap } from '@/utils';
import { Head, useForm, usePage } from '@inertiajs/react';
import { LoaderCircle, Plus, Save } from 'lucide-react';
import FeederTabs from '../tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import React, { useState } from 'react';
import { toast } from 'sonner';
import { Fakultas } from '@/types/master-data/fakultas';
import { ComboboxField } from '@/components/shared/combobox-field';
import { statusBadge } from '@/components/shared/status-badge';
import { ActionButton } from '@/components/action-button';
import { ConfigAkun } from '@/types/utility/feeder/config-akun';
import { PmbGradeDto } from '@/types/kapmb/pmb-grade';

interface ConfigProps extends PageProps {
    fakultas: Fakultas[];
    configAkun: {
        data: ConfigAkun[];
        current_page: number;
        per_page: number;
        last_page: number;
    };
    currentPage: number;
    perPage: number;
}







const Index = () => {
    const {configAkun, fakultas,perPage, currentPage } = usePage<ConfigProps>().props;
    const [open, setOpen] = useState(false);

    const permissions = usePermissionsMap([
        'utility.feeder.config.create',
        'utility.feeder.config.edit',
        'utility.feeder.config.delete',
        'utility.feeder.config.view',
    ]);

    const { data, setData, post,errors, processing, reset } = useForm({
        id: null as number | null,
        fakultas_id: '',
        username:'',
        password:'',
        url:'',
        port:'',
        live: true as boolean
    });



    const options = {
        onSuccess: () => {
            toast.success(data.id ? 'Config Akun Feeder berhasil diperbarui.' : 'Config Akun Feeder berhasil ditambahkan.');
            onHandleClose();
        },
        preserveState: true,
    };


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('utility.feeder.config.store'), options);
    };

    const onHandleClose = () => {
        setData({
            id: null,
            fakultas_id: '',
            username:'',
            password:'',
            url:'',
            port:'',
            live: true
        });
        setOpen(false);
        reset();

        document.body.style.pointerEvents = '';
    };

    const handleUpdate = (item: ConfigAkun) => {
        setOpen(true);
        setData({
            id: item.id,
            fakultas_id: item.fakultas_id ? String(item.fakultas_id) : "",
            username:item.username,
            password:item.password,
            url:item.url,
            port:item.port,
            live: item.live
        });
        document.body.style.pointerEvents = '';
    };



    return (
        <div className="bg-background">
            <Head title="Config Akun Feeder" />
            <div className="w-full">
                <Header title="Config Akun" subtitle="Halaman ini digunakan untuk mengelola data Config Akun Feeder">
                    {permissions['utility.feeder.config.create'] && (
                        <Button variant="primary" className="mb-4" onClick={() => setOpen(true)}>
                            <Plus size={16} />
                            Tambah Config Akun
                        </Button>
                    )}
                </Header>
                <div className="p-4">
                    <FeederTabs />
                </div>

                <Card className="m-4" id="print">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Konfigurasi Feeder</CardTitle>
                            {/*<div>*/}
                            {/*    <DynamicDropdown items={menuCetakLaporan} size="sm" triggerLabel="Cetak Laporan" align="end" />*/}
                            {/*</div>*/}
                        </div>
                    </CardHeader>
                    <CardContent>

                        <TableFilter
                            withFilterPage={true}
                            currentPage={currentPage}
                            perPage={perPage}
                            url={route('utility.feeder.config.index')}
                            placeholder="Cari Config Akun..."
                        />
                        <TableCard className="mt-6">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>No</TableHead>
                                        <TableHead>Username</TableHead>
                                        <TableHead>Url</TableHead>
                                        <TableHead>Port</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Aksi</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {configAkun.data.length === 0 ? (
                                        <TableEmpty colSpan={6} message="Tidak ada data grades formulir." />
                                    ) : (
                                        configAkun.data.map((item, idx) => (
                                            <TableRow key={item.id}>
                                                <TableCell>{idx + 1 + (currentPage - 1) * perPage}</TableCell>
                                                <TableCell>{item.username || '-'}</TableCell>
                                                <TableCell>{item.url}</TableCell>
                                                <TableCell>{item.port || '-'}</TableCell>
                                                <TableCell>{statusBadge(item.live, 'Live', 'Sanbox')}</TableCell>
                                                <TableCell>

                                                        <ActionButton
                                                            isModal={true}
                                                            permissionPrefix="utility.feeder.config"
                                                            actionEdit={() => handleUpdate(item)}
                                                        />
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    )}
                                </TableBody>
                            </Table>
                        </TableCard>
                        {/*<PagePagination data={paginationData} />*/}
                    </CardContent>
                </Card>
            </div>
            <Dialog open={open} onOpenChange={onHandleClose} modal={false}>
                <DialogContent className="sm:max-w-xl">
                    <DialogHeader>
                        <DialogTitle>{data.id ? 'Edit' : 'Tambah'} Config Akun Feeder</DialogTitle>
                    </DialogHeader>
                    <ScrollArea className="h-[70svh]">
                        <form onSubmit={handleSubmit}>
                            <div className="grid gap-4">
                                <div className="space-y-4">
                                    <ComboboxField
                                        label="Fakultas "
                                        name="fakultas_id"
                                        options={fakultas.map((d) => ({
                                            value: d.id.toString(),
                                            label: d.nama_fakultas,
                                        }))}
                                        onChange={(value) => setData('fakultas_id', value.toString())}
                                        value={data.fakultas_id}
                                    />
                                </div>
                                <div className="space-y-4">
                                    <Label htmlFor="grade">Nama</Label>
                                    <Input
                                        id="username"
                                        name="username"
                                        value={data.username}
                                        onChange={(e) => setData('username', e.target.value)}
                                        placeholder="Masukkan username  "
                                    />
                                    {errors.username && <p className="text-sm text-red-500">{errors.username}</p>}
                                </div>
                                <div className="space-y-4">
                                    <Label htmlFor="grade">Password</Label>
                                    <Input
                                        id="password"
                                        name="password"
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        placeholder="Masukkan password  "
                                    />
                                    {errors.password && <p className="text-sm text-red-500">{errors.password}</p>}
                                </div>
                                <div className="space-y-4">
                                    <Label htmlFor="grade">Url</Label>
                                    <Input
                                        id="url"
                                        name="url"
                                        value={data.url}
                                        onChange={(e) => setData('url', e.target.value)}
                                        placeholder="Masukkan url  "
                                    />
                                    {errors.url && <p className="text-sm text-red-500">{errors.url}</p>}
                                </div>
                                <div className="space-y-4">
                                    <Label htmlFor="grade">Port</Label>
                                    <Input
                                        id="port"
                                        name="port"
                                        value={data.port}
                                        onChange={(e) => setData('port', e.target.value)}
                                        placeholder="Masukkan port  "
                                    />
                                    {errors.port && <p className="text-sm text-red-500">{errors.port}</p>}
                                </div>

                                <div className="flex items-center space-x-4">
                                    <Label htmlFor="status">Live</Label>
                                    <Switch id="status" checked={data.live} onCheckedChange={(checked) => setData('live', checked)} />
                                    <Label htmlFor="status">{data.live ? 'Live' : 'Sanbox'}</Label>
                                </div>

                            </div>
                            <div className="mt-4 flex justify-end">
                                <Button type="button" variant="secondary" className="me-3" onClick={onHandleClose} disabled={processing}>
                                    Batal
                                </Button>
                                <Button variant="default" type="submit" disabled={processing}>
                                    {processing ? <LoaderCircle className="animate-spin" /> : <Save /> } Simpan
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

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
