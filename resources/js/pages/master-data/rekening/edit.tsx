import React from "react";
import { Head, Link, useForm,usePage } from "@inertiajs/react";
import AppLayout from "@/layouts/app-layout";
import { Header } from "@/components/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { showSwal } from "@/utils/swal";
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { ArrowLeft, LoaderCircle, Save } from 'lucide-react';
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PageProps } from '@/types'
import { Rekening } from "@/types/master-data/rekening";
import { Kampus } from '@/types/master-data/kampus';

interface EditProps extends PageProps {
    rekening: Rekening;
    kampus: Kampus[];
}
export default function Create() {
     const { rekening,kampus } = usePage<EditProps>().props
    const { data, setData, post, processing, errors, reset } = useForm({
        kode: rekening?.kode || '',
        nama_rekening: rekening?.nama_rekening || '',
        nomor_rekening: rekening?.nomor_rekening || '',
        bank: rekening?.bank || '',
        cabang: rekening?.cabang || '',
        kampus_id: rekening?.kampus_id || '',
        status: rekening?.status || 'aktif',
        _method: 'put'


    })
    const storeData = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        post(route('master-data.rekening.update',rekening.id), {
            onSuccess: () => {
                showSwal({
                    title: "Success!",
                    text: "Data rekening berhasil disimpan!",
                    icon: "success",
                    showConfirmButton: false,
                    timer: 1500,
                });
                reset()
            },
        });
    }
    return (
        <>
            <Head title="Edit Rekening" />
            <div className="w-full">
                <Header title="Edit Rekening" subtitle="Isi data Rekening dengan lengkap dan benar." />

                <div className="w-full">
                   <div className="p-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>
                                Edit Rekening
                            </CardTitle>
                            <CardDescription>
                                Form ini digunakan untuk menambahkan data rekening pengguna. Pastikan semua data yang dimasukkan sudah benar dan lengkap.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="w-full">
                                <form onSubmit={storeData}>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>Nomor Rekening</Label>
                                        <Input type="text" value={data.nomor_rekening} onChange={(e) => setData('nomor_rekening', e.target.value)} placeholder='Masukan nomor rekening'/>
                                        <p className="text-red-500 text-xs">{errors.nomor_rekening}</p>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>Nama Rekening</Label>
                                        <Input type="text" value={data.nama_rekening} onChange={(e) => setData('nama_rekening', e.target.value)} placeholder='Masukan nama rekening' />
                                        <p className="text-red-500 text-xs">{errors.nama_rekening}</p>
                                    </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                                        <div className="mb-4 flex flex-col gap-2">
                                            <Label>Kode Bank</Label>
                                            <Input type="text" value={data.kode} onChange={(e) => setData('kode', e.target.value)} placeholder='Masukan kode bank'/>
                                            <p className="text-red-500 text-xs">{errors.kode}</p>
                                        </div>
                                        <div className="mb-4 flex flex-col gap-2">
                                            <Label>Nama Bank</Label>
                                            <Input type="text" value={data.bank} onChange={(e) => setData('bank', e.target.value)} placeholder='Masukan nama bank'/>
                                            <p className="text-red-500 text-xs">{errors.bank}</p>
                                        </div>
                                        <div className="mb-4 flex flex-col gap-2">
                                            <Label>Cabang</Label>
                                            <Input type="text" value={data.cabang} onChange={(e) => setData('cabang', e.target.value)} placeholder='Masukan cabang'/>
                                            <p className="text-red-500 text-xs">{errors.cabang}</p>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                                        <div className="mb-4 flex flex-col gap-2">
                                            <Label>Kampus</Label>
                                            <Select value={data.kampus_id.toString()} onValueChange={v => setData('kampus_id', v)}>
                                                    <SelectTrigger className="w-100 focus:ring-0">
                                                        <SelectValue placeholder="Pilih Kampus"/>
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {kampus.map((item) => (
                                                            <SelectItem key={item.id} value={item.id.toString()}>
                                                                {item.nama}
                                                            </SelectItem>
                                                        ))}


                                                    </SelectContent>
                                                </Select>
                                            <p className="text-red-500 text-xs">{errors.kampus_id}</p>
                                        </div>
                                        <div className="mb-4 flex flex-col gap-2">
                                            <Label>Status </Label>
                                            <Switch
                                                checked={data.status === 'aktif'}
                                                onCheckedChange={checked => setData('status', checked ? 'aktif' : 'nonaktif')}
                                            />
                                            <p className="text-red-500 text-xs">{errors.status}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button variant="danger" asChild>
                                            <Link href='/dashboard/master-data/rekening'><ArrowLeft/> Kembali</Link>
                                        </Button>
                                        <Button variant="default" type="submit" disabled={processing}>
                                            {processing ? <LoaderCircle className="animate-spin" /> : <Save /> } Simpan Data
                                        </Button>
                                    </div>
                                </form>
                            </div>
                        </CardContent>
                    </Card>
                </div>
                </div>
            </div>
        </>
    );
}

Create.layout = (page: React.ReactNode) => <AppLayout children={page} />;
