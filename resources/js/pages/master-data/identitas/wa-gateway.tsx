import React from "react";
import { Head,usePage } from "@inertiajs/react";
import AppLayout from "@/layouts/app-layout";
import { Header } from "@/components/header";
import IdentitasTabs from './IdentitasTabs';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {  LoaderCircle, Save } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { useForm } from '@inertiajs/react';
import { PageProps } from '@/types'
import { WaGateway } from '@/types/master-data/wa-gateway';
import { showSwal } from "@/utils/swal";

interface EditProps extends PageProps {
    wa_gateway: WaGateway;
}
export default function Index() {

    const { wa_gateway } = usePage<EditProps>().props;

    const { data, setData, post, processing, errors } = useForm({
        url: wa_gateway?.url || '',
        id_device: wa_gateway?.id_device || '',
        token: wa_gateway?.token || '',
        phone: wa_gateway?.phone || '',
        footer: wa_gateway?.footer || '',
        status: wa_gateway?.status || 'aktif',
        konfirmasi_wa: wa_gateway?.konfirmasi_wa || 'aktif',
    });
    const storeData = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        post(route('master-data.identitas.wa-gateway.store'), {
            onSuccess: () => {
                showSwal({
                    title: "Success!",
                    text: "Data berhasil disimpan!",
                    icon: "success",
                    showConfirmButton: false,
                    timer: 1500,
                });
            },
        });
    };
    return (
        <>
            <Head title="Identitas Univ" />
            <div className="w-full">
                <Header title="Wa Gateway" subtitle="Halaman ini digunakan untuk mengelola wa gateway." />
                <div className="border-b border-gray-200 p-6 mb-4">
                    <IdentitasTabs active={route().current() || ''} />
                </div>
                <div className="w-full">
                    <div className="p-6">
                        <Card>
                            <CardHeader>
                                <CardTitle> Wa Gateway</CardTitle>
                                <CardDescription>Form ini digunakan untuk menambahkan Wa Gateway</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={storeData} className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                                        <div>
                                            <Label>Url API WA</Label>
                                            <Input type="text" value={data.url || ''} onChange={e => setData('url', e.target.value)} placeholder="Masukkan URL API WA" />
                                            {errors.url && <p className="text-red-500 text-xs">{errors.url}</p>}
                                        </div>
                                        <div>
                                            <Label>Phone</Label>
                                            <Input type="text" value={data.phone || ''} onChange={e => setData('phone', e.target.value)} placeholder="Masukkan phone API WA" />
                                            {errors.phone && <p className="text-red-500 text-xs">{errors.phone}</p>}
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <Label>ID Device</Label>
                                            <Input type="text" value={data.id_device || ''} onChange={e => setData('id_device', e.target.value)} placeholder="Masukkan ID Device" />
                                            {errors.id_device && <p className="text-red-500 text-xs">{errors.id_device}</p>}
                                        </div>
                                        <div>
                                            <Label>API WA</Label>
                                            <Input type="text" value={data.token || ''} onChange={e => setData('token', e.target.value)} placeholder="Masukkan API WA" />
                                            {errors.token && <p className="text-red-500 text-xs">{errors.token}</p>}
                                        </div>
                                    </div>
                                    <div>
                                        <Label>Footer WA</Label>
                                        <Input type="text" value={data.footer || ''} onChange={e => setData('footer', e.target.value)} placeholder="Masukkan Footer WA" />
                                        {errors.footer && <p className="text-red-500 text-xs">{errors.footer}</p>}
                                    </div>
                                    <div className="flex flex-wrap gap-8 mb-6">
                                        <div className="flex items-center gap-2">
                                            <Switch
                                                checked={data.status === 'aktif'}
                                                onCheckedChange={checked => setData('status', checked ? 'aktif' : 'nonaktif')}
                                            />
                                            <Label>Aktifkan WA</Label>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Switch
                                                checked={data.konfirmasi_wa === 'aktif'}
                                                onCheckedChange={checked => setData('konfirmasi_wa', checked ? 'aktif' : 'nonaktif')}
                                            />
                                            <Label>Konfirmasi Nomor WA</Label>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">

                                        <Button variant="default" type="submit" disabled={processing}>
                                            {processing ? <LoaderCircle className="animate-spin" /> : <Save />} Simpan Data
                                        </Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </>
    );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
