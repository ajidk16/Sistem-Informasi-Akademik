import React from "react";
import { Head, usePage, useForm } from "@inertiajs/react";
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import AppLayout from "@/layouts/app-layout";
import { Header } from "@/components/header";
import { Table, TableBody, TableFilter, TableEmpty, TableCell, TableCard, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PageProps } from "@/types/index";
import { Button } from '@/components/ui/button';
import { PlusCircle, Save, X } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { showSwal } from "@/utils/swal";
import BiayaTabs from '../biayaTabs';
import { Beasiswa, BeasiswaLink } from "@/types/master-data/biaya/beasiswa";

interface IndexProps extends PageProps {
    beasiswa: {
          data: Beasiswa[];
          links: BeasiswaLink[];
          current_page: number,
          per_page: number;
        };
    currentPage: number;
    perPage: number;
}

export default function Index() {
    const { beasiswa, currentPage, perPage } = usePage<IndexProps>().props;
    const { t } = useTranslation();

    const [isOpen, setIsOpen] = useState(false);
    const [isEdit, setIsEdit] = useState(false);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        id: 0,
        grade_ipk: '',
        ipk_min: '',
        ipk_max: '',
        sks_min: '',
        keterangan: '',
        status: 1,
    });

    const handleModalAdd = () => {
        setIsEdit(false);
        reset();
        setData({
            id: 0,
            grade_ipk: '',
            ipk_min: '',
            ipk_max: '',
            sks_min: '',
            keterangan: '',
            status: 1,
        });
        setIsOpen(true);
    };

    const handleModalEdit = (item: Beasiswa) => {
        setIsEdit(true);
        setData({
            id: item.id,
            grade_ipk: item.grade_ipk,
            ipk_min: item.ipk_min.toString(),
            ipk_max: item.ipk_max.toString(),
            sks_min: item.sks_min.toString(),
            keterangan: item.keterangan,
            status: item.status,
        });
        setIsOpen(true);
    };



    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (isEdit) {
            put(route('master-data.biaya-potongan.beasiswa.update', data.id), {
                onSuccess: () => {
                    showSwal({
                        title: t('form.success'),
                        text: t('master_data.beasiswa.success.updated'),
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
                }
            });
        } else {
            post(route('master-data.biaya-potongan.beasiswa.store'), {
                onSuccess: () => {
                    showSwal({
                        title: t('form.success'),
                        text: t('master_data.beasiswa.success.created'),
                        icon: "success",
                        showConfirmButton: false,
                        timer: 1500,
                    });
                    reset();
                    setIsOpen(false);
                },
                onError: (errors) => {
                    console.error('Error:', errors);
                }
            });
        }
    };

    return (
        <>
            <Head title={t('master_data.beasiswa.title')} />
            <div className="w-full">
                <Header title={t('master_data.beasiswa.title')} subtitle={t('master_data.beasiswa.subtitle')}>
                    <Dialog open={isOpen} onOpenChange={setIsOpen}>
                        <DialogTrigger asChild>
                            <Button variant='outline' onClick={handleModalAdd}>
                                <PlusCircle className="size-4"/> <span className="hidden sm:inline-flex">{t('master_data.beasiswa.add_button')}</span>
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                                <DialogTitle>{isEdit ? t('master_data.beasiswa.edit_title') : t('master_data.beasiswa.create_title')}</DialogTitle>
                            </DialogHeader>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-4">
                                    <div>
                                        <Label htmlFor="grade_ipk">{t('master_data.beasiswa.form.grade_ipk')} *</Label>
                                        <Input
                                            id="grade_ipk"
                                            value={data.grade_ipk}
                                            onChange={(e) => setData('grade_ipk', e.target.value)}
                                            placeholder={t('master_data.beasiswa.form.grade_ipk_placeholder')}
                                            required
                                        />
                                        {errors.grade_ipk && <p className="text-red-500 text-sm mt-1">{errors.grade_ipk}</p>}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <Label htmlFor="ipk_min">{t('master_data.beasiswa.form.ipk_min')} *</Label>
                                            <Input
                                                id="ipk_min"
                                                type="number"
                                                step="0.01"
                                                min="0"
                                                max="4"
                                                value={data.ipk_min}
                                                onChange={(e) => setData('ipk_min', e.target.value)}
                                                placeholder={t('master_data.beasiswa.form.ipk_min_placeholder')}
                                                required
                                            />
                                            {errors.ipk_min && <p className="text-red-500 text-sm mt-1">{errors.ipk_min}</p>}
                                        </div>

                                        <div>
                                            <Label htmlFor="ipk_max">{t('master_data.beasiswa.form.ipk_max')} *</Label>
                                            <Input
                                                id="ipk_max"
                                                type="number"
                                                step="0.01"
                                                min="0"
                                                max="4"
                                                value={data.ipk_max}
                                                onChange={(e) => setData('ipk_max', e.target.value)}
                                                placeholder={t('master_data.beasiswa.form.ipk_max_placeholder')}
                                                required
                                            />
                                            {errors.ipk_max && <p className="text-red-500 text-sm mt-1">{errors.ipk_max}</p>}
                                        </div>
                                    </div>

                                    <div>
                                        <Label htmlFor="sks_min">{t('master_data.beasiswa.form.sks_min')} *</Label>
                                        <Input
                                            id="sks_min"
                                            type="number"
                                            min="0"
                                            value={data.sks_min}
                                            onChange={(e) => setData('sks_min', e.target.value)}
                                            placeholder={t('master_data.beasiswa.form.sks_min_placeholder')}
                                            required
                                        />
                                        {errors.sks_min && <p className="text-red-500 text-sm mt-1">{errors.sks_min}</p>}
                                    </div>

                                    <div>
                                        <Label htmlFor="keterangan">{t('master_data.beasiswa.form.keterangan')}</Label>
                                        <Textarea
                                            id="keterangan"
                                            value={data.keterangan}
                                            onChange={(e) => setData('keterangan', e.target.value)}
                                            placeholder={t('master_data.beasiswa.form.keterangan_placeholder')}
                                            rows={4}
                                        />
                                        {errors.keterangan && <p className="text-red-500 text-sm mt-1">{errors.keterangan}</p>}
                                    </div>

                                    <div className="flex items-center space-x-2">
                                        <Checkbox
                                            id="status"
                                            checked={data.status === 1}
                                            onCheckedChange={(checked) => setData('status', checked ? 1 : 0)}
                                        />
                                        <Label htmlFor="status" className="text-sm font-normal">
                                            {t('master_data.beasiswa.form.status_aktif')}
                                        </Label>
                                    </div>
                                </div>

                                <div className="flex justify-end space-x-2 pt-4">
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
                <div className="border-b border-gray-200 p-6 mb-4">
                    <BiayaTabs active={route().current() || ''} />
                </div>
                <div className="w-full">
                    <div className="p-6">
                        <div className="mb-5">
                            <TableFilter
                                withFilterPage
                                currentPage={currentPage}
                                perPage={perPage}
                                url={route('master-data.biaya-potongan.beasiswa.index')}
                                placeholder={t('master_data.beasiswa.search_placeholder')}
                            />
                        </div>

                        <TableCard>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[80px] text-center">{t('master_data.beasiswa.table.no')}</TableHead>
                                        <TableHead>{t('master_data.beasiswa.table.grade')}</TableHead>
                                        <TableHead>{t('master_data.beasiswa.table.ipk_min')}</TableHead>
                                        <TableHead>{t('master_data.beasiswa.table.ipk_max')}</TableHead>
                                        <TableHead>{t('master_data.beasiswa.table.sks_min')}</TableHead>
                                        <TableHead>{t('master_data.beasiswa.table.keterangan')}</TableHead>
                                        <TableHead className="w-[80px] text-center">{t('master_data.beasiswa.table.status')}</TableHead>
                                        <TableHead className="w-[100px] text-center">{t('master_data.beasiswa.table.aksi')}</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                {beasiswa.data.length === 0 ? (
                                    <TableEmpty colSpan={8} message={t('common.empty_data')}/>
                                ) : (
                                    beasiswa.data.map((item, index) => (
                                        <TableRow key={item.id}>
                                            <TableCell className="text-center">
                                                {(currentPage - 1) * perPage + index + 1}
                                            </TableCell>
                                            <TableCell className="font-medium">{item.grade_ipk}</TableCell>
                                            <TableCell>{item.ipk_min}</TableCell>
                                            <TableCell>{item.ipk_max}</TableCell>
                                            <TableCell>{item.sks_min}</TableCell>
                                            <TableCell>{item.keterangan}</TableCell>
                                            <TableCell className="text-center">
                                                {item.status === 1 ? (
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
                                                        title="Edit"
                                                    >
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                        </svg>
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
