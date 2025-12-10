import React from "react";
import { Head, usePage, useForm } from "@inertiajs/react";
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import AppLayout from "@/layouts/app-layout";
import { Header } from "@/components/header";
import { Table,TableBody,TableEmpty,TableCell ,TableFilter, TableCard, TableHead, TableHeader, TableRow } from "@/components/ui/table";

import { PageProps } from "@/types/index";
import { Button } from '@/components/ui/button';
import { PlusCircle, Save, X,Edit } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { showSwal } from "@/utils/swal";
import { Switch } from "@/components/ui/switch";

import KurikulumTabs from '../kurikulumTabs';
import { JenisMK, JenisMKLink } from "@/types/master-data/matakuliah/jenis-mk";
import { Prodi } from "@/types/master-data/prodi";



interface IndexProps extends PageProps {
    jenisMK: {
        data: JenisMK[];
        links: JenisMKLink[];
        current_page: number;
        per_page: number;
    };
    prodis: Prodi[];
    currentPage: number;
    perPage: number;
}

export default function Index() {
    const { jenisMK, prodis, currentPage, perPage } = usePage<IndexProps>().props;
    const { t } = useTranslation();

    const [isOpen, setIsOpen] = useState(false);
    const [isEdit, setIsEdit] = useState(false);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        id: 0 as number,
        urutan: 0,
        singkatan: '',
        nama: '',
        nama_inggris: '',
        prodi_id: 0,
        status: true as boolean,
    });

    const handleModalAdd = () => {
        setIsEdit(false);
        reset();
        setData({
            id: 0,
            urutan: 0,
            singkatan: '',
            nama: '',
            nama_inggris: '',
            prodi_id: 0,
            status: true,
        });
        setIsOpen(true);
    };

    const handleModalEdit = (item: JenisMK) => {
        setIsEdit(true);
        setData({
            id: Number(item.id),
            urutan: Number(item.urutan),
            singkatan: item.singkatan,
            nama: item.nama,
            nama_inggris: item.nama_inggris,
            prodi_id: Number(item.prodi_id),
            status: Boolean(item.status),
        });
        setIsOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

       const method = isEdit ? put : post;
        const url = isEdit
            ? route('master-data.matakuliah.jenis-mk.update', data.id)
            : route('master-data.matakuliah.jenis-mk.store');
        const successMessage = isEdit
            ? t('master_data.jenis_mk.success.updated')
            : t('master_data.jenis_mk.success.created');

        method(url, {
            onSuccess: () => {
                showSwal({
                    title: t('form.success'),
                    text: successMessage,
                    icon: "success",
                    showConfirmButton: false,
                    timer: 1500,
                });
                reset();
                setIsOpen(false);
                setIsEdit(false);
            },
            onError: (errors) => {
                console.error('Error:', errors);
            },
        });
    };

    return (
        <>
            <Head title={t('master_data.jenis_mk.title')} />
            <div className="w-full">
                <Header title={t('master_data.jenis_mk.title')} subtitle={t('master_data.jenis_mk.subtitle')}>
                    <Dialog open={isOpen} onOpenChange={setIsOpen}>
                        <DialogTrigger asChild>
                            <Button variant='outline' onClick={handleModalAdd}>
                                <PlusCircle className="size-4"/> <span className="hidden sm:inline-flex">{t('master_data.jenis_mk.add_button')}</span>
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                                <DialogTitle>{isEdit ? t('master_data.jenis_mk.edit_title') : t('master_data.jenis_mk.create_title')}</DialogTitle>
                            </DialogHeader>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <Label htmlFor="urutan">{t('master_data.jenis_mk.form.urutan_tampilan')}</Label>
                                            <Input
                                                id="urutan"
                                                type="number"
                                                min="0"
                                                value={data.urutan.toString()}
                                                onChange={e => {
                                                    const value = e.target.value;
                                                    if (value === '') {
                                                        setData('urutan', 0);
                                                    } else {
                                                        const numValue = parseInt(value);
                                                        setData('urutan', isNaN(numValue) ? 0 : numValue);
                                                    }
                                                }}
                                                placeholder="0"
                                                required
                                            />
                                            {errors.urutan && <p className="text-red-500 text-sm mt-1">{errors.urutan}</p>}
                                        </div>
                                        <div>
                                            <Label htmlFor="singkatan">{t('master_data.jenis_mk.form.singkatan')}</Label>
                                            <Input
                                                id="singkatan"
                                                value={data.singkatan}
                                                onChange={e => setData('singkatan', e.target.value)}
                                                placeholder="MPB"
                                                required
                                            />
                                            {errors.singkatan && <p className="text-red-500 text-sm mt-1">{errors.singkatan}</p>}
                                        </div>
                                    </div>


                                    <div>
                                        <Label htmlFor="nama">{t('master_data.jenis_mk.form.nama')}</Label>
                                        <Input
                                            id="nama"
                                            value={data.nama}
                                            onChange={e => setData('nama', e.target.value)}
                                            placeholder="PERILAKU BERKARYA"
                                            required
                                        />
                                        {errors.nama && <p className="text-red-500 text-sm mt-1">{errors.nama}</p>}
                                    </div>
                                    <div>
                                        <Label htmlFor="nama_inggris">{t('master_data.jenis_mk.form.nama_inggris')}</Label>
                                        <Input
                                            id="nama_inggris"
                                            value={data.nama_inggris}
                                            onChange={e => setData('nama_inggris', e.target.value)}
                                            placeholder="A COURSE IN WORKING BEHAVIOR"
                                            required
                                        />
                                        {errors.nama_inggris && <p className="text-red-500 text-sm mt-1">{errors.nama_inggris}</p>}
                                    </div>

                                    <div>
                                        <Label htmlFor="prodi_id">{t('master_data.jenis_mk.form.program_studi')}</Label>
                                        <Select
                                            value={data.prodi_id ? String(data.prodi_id) : ''}
                                            onValueChange={value => setData('prodi_id', parseInt(value))}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder={t('master_data.jenis_mk.form.program_studi_placeholder')} />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {prodis.length === 0 ? (
                                                    <SelectItem value="" disabled>
                                                        {t('common.empty_data')}
                                                    </SelectItem>
                                                ) : (
                                                    prodis.map((prodi: Prodi) => (
                                                        <SelectItem key={prodi.id} value={String(prodi.id)}>
                                                            {prodi.kode_prodi} - {prodi.nama_prodi}
                                                        </SelectItem>
                                                    ))
                                                )}
                                            </SelectContent>
                                        </Select>
                                        {errors.prodi_id && <p className="text-red-500 text-sm mt-1">{errors.prodi_id}</p>}
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <Label>{t('form.status')}</Label>
                                        <Switch
                                            checked={data.status === true}
                                            onCheckedChange={checked => setData('status', checked ? true : false)}
                                        />
                                        <p className="text-red-500 text-xs">{errors.status}</p>
                                    </div>
                                </div>
                                <div className="flex space-x-2">
                                    <Button variant="outline" type="button" onClick={() => { reset(); setIsOpen(false); }}>
                                        <X /> {t('form.cancel')}
                                    </Button>
                                    <Button type="submit" disabled={processing}>
                                        <Save className="size-4 mr-2" />
                                        {processing ? t('form.saving') : t('form.save')}
                                    </Button>
                                </div>
                            </form>
                        </DialogContent>
                    </Dialog>
                </Header>

                {/* Tabs */}
                <div className="border-b border-gray-200 mb-6">
                    <KurikulumTabs active={route().current() || ''} />
                </div>

                <div className="w-full">
                    <div className="p-6">
                        <div className="mb-5">
                            <TableFilter
                                withFilterPage
                                currentPage={currentPage}
                                perPage={perPage}
                                url={route('master-data.matakuliah.jenis-mk.index')}
                                placeholder={t('master_data.jenis_mk.search_placeholder')}
                            />
                        </div>

                        <TableCard>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[80px] text-center">{t('master_data.jenis_mk.table.urutan')}</TableHead>
                                        <TableHead className="w-[100px] text-center">{t('master_data.jenis_mk.table.singkatan')}</TableHead>
                                        <TableHead>{t('master_data.jenis_mk.table.nama')}</TableHead>
                                        <TableHead>{t('master_data.jenis_mk.table.nama_inggris')}</TableHead>
                                        <TableHead className="text-center">{t('master_data.jenis_mk.table.program_studi')}</TableHead>
                                        <TableHead className="text-center">{t('master_data.jenis_mk.table.status')}</TableHead>
                                        <TableHead className="w-[100px] text-center">{t('master_data.jenis_mk.table.aksi')}</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {jenisMK.data.length === 0 ? (
                                        <TableEmpty colSpan={7} message={t('common.empty_data')}/>
                                    ) : (
                                        jenisMK.data.map((item) => (
                                            <TableRow key={item.id}>
                                                <TableCell className="text-center font-medium ">
                                                    {item.urutan}
                                                </TableCell>
                                                <TableCell className="text-center font-medium ">
                                                    {item.singkatan}
                                                </TableCell>
                                                <TableCell className="font-medium">{item.nama}</TableCell>
                                                <TableCell>{item.nama_inggris}</TableCell>
                                                <TableCell className="text-center">
                                                    {item.prodi ? (
                                                        <span className="text-sm bg-gray-100 px-2 py-1 rounded">
                                                            {item.prodi.kode_prodi} - {item.prodi.nama_prodi}
                                                        </span>
                                                    ) : (
                                                        <span className="text-gray-500">-</span>
                                                    )}
                                                </TableCell>
                                                <TableCell className="text-center">
                                                    {item.status == true ? (
                                                        <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
                                                            {t('status.aktif')}
                                                        </span>
                                                    ) : (
                                                        <span className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded">
                                                            {t('status.nonaktif')}
                                                        </span>
                                                    )}
                                                </TableCell>
                                                <TableCell className="text-center">
                                                    <div className="flex justify-center space-x-2">
                                                        <button
                                                            className="bg-yellow-400 hover:bg-yellow-500 text-white rounded p-2 transition-colors"
                                                            onClick={() => handleModalEdit(item)}
                                                            title={t('form.edit')}
                                                        >
                                                            <Edit className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    )}
                                </TableBody>
                            </Table>
                        </TableCard>
                    </div>
                </div>
            </div>
        </>
    );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
