import React from "react";
import { Head, useForm, Link, usePage } from "@inertiajs/react";
import AppLayout from "@/layouts/app-layout";
import { Header } from "@/components/header";
import IdentitasTabs from './IdentitasTabs';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Switch } from "@/components/ui/switch"
import { showSwal } from "@/utils/swal";
import { PageProps } from '@/types'
import { GoogleCaptcha } from '@/types/master-data/google-captcha';
import { Button } from '@/components/ui/button';
import { ArrowLeft, LoaderCircle,Save } from 'lucide-react'
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface EditProps extends PageProps {
    google_captcha: GoogleCaptcha;
}
export default function Index() {
    const { google_captcha } = usePage<EditProps>().props;

    const { data, setData, post, processing, errors } = useForm({
        url: google_captcha?.url || '',
        site_key: google_captcha?.site_key || '',
        secret_key: google_captcha?.secret_key || '',
        status: 'aktif', // fallback default, jika tidak ada di google_captcha
    });

    const storeData = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        post(route('master-data.identitas.google-captcha.store'), {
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
                <Header title="Identitas Universitas" subtitle="Halaman ini digunakan untuk mengelola data identitas universitas. Anda dapat mengubah nama, alamat, dan informasi lainnya yang berkaitan dengan universitas." />
                <div className="border-b border-gray-200 p-6 mb-4">
                    <IdentitasTabs active={route().current() || ''} />
                </div>
                <div className="w-full">
                    <div className="p-6">
                        <Card>
                            <CardHeader>
                                <CardTitle> Google Captcha</CardTitle>
                                <CardDescription>Form ini digunakan untuk menambahkan Google Captcha</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={storeData} className="space-y-4">
                                    <div>
                                        <Label>Url</Label>
                                        <Input type="text" value={data.url || ''} onChange={e => setData('url', e.target.value)} placeholder="Masukkan kode universitas" />
                                        {errors.url && <p className="text-red-500 text-xs">{errors.url}</p>}
                                    </div>
                                    <div>
                                        <Label>Captcha Site key</Label>
                                        <Input type="text" value={data.site_key || ''} onChange={e => setData('site_key', e.target.value)} placeholder="Masukkan kode universitas" />
                                        {errors.site_key && <p className="text-red-500 text-xs">{errors.site_key}</p>}
                                    </div>
                                    <div>
                                        <Label>Captcha Secret Key</Label>
                                        <Input type="text" value={data.secret_key || ''} onChange={e => setData('secret_key', e.target.value)} placeholder="Masukkan kode universitas" />
                                        {errors.secret_key && <p className="text-red-500 text-xs">{errors.secret_key}</p>}
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>Status </Label>
                                        <Switch
                                            checked={data.status === 'aktif'}
                                            onCheckedChange={checked => setData('status', checked ? 'aktif' : 'nonaktif')}
                                        />
                                        <p className="text-red-500 text-xs">{errors.status}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button variant="danger" asChild>
                                            <Link href='/dashboard/master-data/identitas/universitas'><ArrowLeft /> Kembali</Link>
                                        </Button>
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
