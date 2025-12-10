import React from "react";
import { Head, usePage, useForm } from "@inertiajs/react";
import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';
import AppLayout from "@/layouts/app-layout";
import { Header } from "@/components/header";
import { Table,TableBody,TableEmpty,TableCell ,TableFilter, TableCard, TableHead, TableHeader, TableRow } from "@/components/ui/table";

import { PageProps } from "@/types/index";
import { Button } from '@/components/ui/button';
import { PlusCircle, Save, X,Edit } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { showSwal } from "@/utils/swal";
import { Switch } from "@/components/ui/switch";

import KurikulumTabs from '../kurikulumTabs';
import { MasterMK, MasterMKLink } from "@/types/master-data/matakuliah/master-mk";



interface IndexProps extends PageProps {
    masterMK: {
        data: MasterMK[];
        links: MasterMKLink[];
        current_page: number;
        per_page: number;
    };
    currentPage: number;
    perPage: number;
}

export default function Index() {
    const { masterMK, currentPage, perPage } = usePage<IndexProps>().props;
    const { t } = useTranslation();

    const [isOpen, setIsOpen] = useState(false);
    const [isEdit, setIsEdit] = useState(false);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        id: 0 as number,
        kode: '',
        nama: '',
        sks_tatapmuka: 0 as number,
        sks_praktek: 0 as number,
        sks_praktek_lapangan: 0 as number,
        sks_simulasi: 0 as number,
        total_sks: 0 as number,
        status: true as boolean,
    });

    // Auto calculate total_sks when any SKS field changes
    useEffect(() => {
        const total = (data.sks_tatapmuka || 0) + (data.sks_praktek || 0) + (data.sks_praktek_lapangan || 0) + (data.sks_simulasi || 0);
        if (total !== data.total_sks) {
            setData('total_sks', total);
        }
    }, [data.sks_tatapmuka, data.sks_praktek, data.sks_praktek_lapangan, data.sks_simulasi, data.total_sks, setData]);

    const handleModalAdd = () => {
        setIsEdit(false);
        reset();
        setData({
            id: 0,
            kode: '',
            nama: '',
            sks_tatapmuka: 0,
            sks_praktek: 0,
            sks_praktek_lapangan: 0,
            sks_simulasi: 0,
            total_sks: 0,
            status: true,
        });
        setIsOpen(true);
    };

    const handleModalEdit = (item: MasterMK) => {
        setIsEdit(true);
        const calculatedTotal = (item.sks_tatapmuka || 0) + (item.sks_praktek || 0) + (item.sks_praktek_lapangan || 0) + (item.sks_simulasi || 0);
        setData({
            id: Number(item.id),
            kode: item.kode,
            nama: item.nama,
            sks_praktek: item.sks_praktek,
            sks_tatapmuka: item.sks_tatapmuka,
            sks_praktek_lapangan: item.sks_praktek_lapangan,
            sks_simulasi: item.sks_simulasi,
            total_sks: calculatedTotal,
            status: Boolean(item.status),
        });
        setIsOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

       const method = isEdit ? put : post;
        const url = isEdit
            ? route('master-data.matakuliah.master-mk.update', data.id)
            : route('master-data.matakuliah.master-mk.store');
        const successMessage = isEdit
            ? t('master_data.master_mk.success.updated')
            : t('master_data.master_mk.success.created');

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
            <Head title={t('master_data.master_mk.title')} />
            <div className="w-full">
                <Header title={t('master_data.master_mk.title')} subtitle={t('master_data.master_mk.subtitle')}>
                    <Dialog open={isOpen} onOpenChange={setIsOpen}>
                        <DialogTrigger asChild>
                            <Button variant='outline' onClick={handleModalAdd}>
                                <PlusCircle className="size-4"/> <span className="hidden sm:inline-flex">{t('master_data.master_mk.add_button')}</span>
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                                <DialogTitle>{isEdit ? t('master_data.master_mk.edit_title') : t('master_data.master_mk.create_title')}</DialogTitle>
                            </DialogHeader>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <Label htmlFor="kode">{t('master_data.master_mk.form.kode')}</Label>
                                            <Input
                                                id="kode"
                                                type="text"
                                                value={data.kode.toString()}
                                                onChange={e => {
                                                        setData('kode', e.target.value);
                                                }}
                                                placeholder={t('master_data.master_mk.form.kode_placeholder')}
                                                required
                                            />
                                            {errors.kode && <p className="text-red-500 text-sm mt-1">{errors.kode}</p>}
                                        </div>
                                        <div>
                                            <Label htmlFor="nama">{t('master_data.master_mk.form.nama')}</Label>
                                            <Input
                                                id="nama"
                                                value={data.nama}
                                                onChange={e => setData('nama', e.target.value)}
                                                placeholder={t('master_data.master_mk.form.nama_placeholder')}
                                                required
                                            />
                                            {errors.nama && <p className="text-red-500 text-sm mt-1">{errors.nama}</p>}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
                                        <div>
                                            <Label htmlFor="sks_tatapmuka">{t('master_data.master_mk.form.sks_tatapmuka')}</Label>
                                            <Input
                                                id="sks_tatapmuka"
                                                type="number"
                                                min="0"
                                                value={data.sks_tatapmuka || ''}
                                                onChange={e => setData('sks_tatapmuka', Number(e.target.value))}
                                                placeholder="0"
                                            />
                                            {errors.sks_tatapmuka && <p className="text-red-500 text-sm mt-1">{errors.sks_tatapmuka}</p>}
                                        </div>
                                        <div>
                                            <Label htmlFor="sks_praktek">{t('master_data.master_mk.form.sks_praktek')}</Label>
                                            <Input
                                                id="sks_praktek"
                                                type="number"
                                                min="0"
                                                value={data.sks_praktek || ''}
                                                onChange={e => setData('sks_praktek', Number(e.target.value))}
                                                placeholder="0"
                                            />
                                            {errors.sks_praktek && <p className="text-red-500 text-sm mt-1">{errors.sks_praktek}</p>}
                                        </div>
                                        <div>
                                            <Label htmlFor="sks_praktek_lapangan">{t('master_data.master_mk.form.sks_praktek_lapangan')}</Label>
                                            <Input
                                                id="sks_praktek_lapangan"
                                                type="number"
                                                min="0"
                                                value={data.sks_praktek_lapangan || ''}
                                                onChange={e => setData('sks_praktek_lapangan', Number(e.target.value))}
                                                placeholder="0"
                                            />
                                            {errors.sks_praktek_lapangan && <p className="text-red-500 text-sm mt-1">{errors.sks_praktek_lapangan}</p>}
                                        </div>
                                        <div>
                                            <Label htmlFor="sks_simulasi">{t('master_data.master_mk.form.sks_simulasi')}</Label>
                                            <Input
                                                id="sks_simulasi"
                                                type="number"
                                                min="0"
                                                value={data.sks_simulasi || ''}
                                                onChange={e => setData('sks_simulasi', Number(e.target.value))}
                                                placeholder="0"
                                            />
                                            {errors.sks_simulasi && <p className="text-red-500 text-sm mt-1">{errors.sks_simulasi}</p>}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <Label htmlFor="total_sks">{t('master_data.master_mk.form.total_sks')}</Label>
                                            <Input
                                                id="total_sks"
                                                type="number"
                                                value={data.total_sks || 0}
                                                readOnly
                                                className="bg-gray-50 cursor-not-allowed"
                                                placeholder="Auto calculated"
                                            />
                                            <p className="text-xs text-gray-500 mt-1">Otomatis dihitung dari semua SKS</p>
                                            {errors.total_sks && <p className="text-red-500 text-sm mt-1">{errors.total_sks}</p>}
                                        </div>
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
                                url={route('master-data.matakuliah.master-mk.index')}
                                placeholder={t('master_data.master_mk.search_placeholder')}
                            />
                        </div>

                        <TableCard>
                            <Table>
                                <TableHeader>
                                    {/* First row - Main headers with colspan */}
                                    <TableRow>
                                        <TableHead rowSpan={2} className="w-[100px] text-center align-middle border-r">{t('master_data.master_mk.table.kode')}</TableHead>
                                        <TableHead rowSpan={2} className="text-center align-middle border-r">{t('master_data.master_mk.table.nama')}</TableHead>
                                        <TableHead colSpan={4} className="text-center border-r bg-gray-50">Rincian SKS</TableHead>
                                        <TableHead rowSpan={2} className="w-[100px] text-center align-middle border-r">{t('master_data.master_mk.table.total_sks')}</TableHead>

                                        <TableHead rowSpan={2} className="w-[100px] text-center align-middle border-r">{t('master_data.master_mk.table.status')}</TableHead>
                                        <TableHead rowSpan={2} className="w-[100px] text-center align-middle">{t('master_data.master_mk.table.aksi')}</TableHead>
                                    </TableRow>
                                    {/* Second row - SKS detail headers */}
                                    <TableRow>
                                        <TableHead className="w-[100px] text-center border-r">{t('master_data.master_mk.table.sks_tatapmuka')}</TableHead>
                                        <TableHead className="w-[100px] text-center border-r">{t('master_data.master_mk.table.sks_praktek')}</TableHead>
                                        <TableHead className="w-[120px] text-center border-r">{t('master_data.master_mk.table.sks_praktek_lapangan')}</TableHead>
                                        <TableHead className="w-[100px] text-center border-r">{t('master_data.master_mk.table.sks_simulasi')}</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {masterMK.data.length === 0 ? (
                                        <TableEmpty colSpan={10} message={t('common.empty_data')}/>
                                    ) : (
                                        masterMK.data.map((item) => (
                                            <TableRow key={item.id}>
                                                <TableCell className="text-center font-medium border-r">
                                                    {item.kode}
                                                </TableCell>
                                                <TableCell className="font-medium text-center border-r">
                                                    {item.nama}
                                                </TableCell>
                                                <TableCell className="text-center border-r">
                                                    {item.sks_tatapmuka}
                                                </TableCell>
                                                <TableCell className="text-center border-r">
                                                    {item.sks_praktek}
                                                </TableCell>
                                                <TableCell className="text-center border-r">
                                                    {item.sks_praktek_lapangan}
                                                </TableCell>
                                                <TableCell className="text-center border-r">
                                                    {item.sks_simulasi}
                                                </TableCell>
                                                <TableCell className="text-center border-r">
                                                    {item.total_sks}
                                                </TableCell>

                                                <TableCell className="text-center border-r">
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
