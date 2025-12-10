import React from "react";
import { Head, usePage,router, useForm } from "@inertiajs/react";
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

import { showSwal } from "@/utils/swal";
import { Switch } from "@/components/ui/switch";

import KurikulumTabs from '../kurikulumTabs';
import { JenisKurikulum, JenisKurikulumLink } from "@/types/master-data/matakuliah/jenis-kurikulum";
import { Prodi } from '@/types/master-data/prodi';
import { SelectOption } from '@/components/shared/filter-select-input';
import { ComboboxField } from '@/components/shared/combobox-field';
import { toast } from 'sonner';


interface FiltersState {

    prodi_id: string;

}

interface FilterConfig {
    id: keyof FiltersState;
    label: string;
    placeholder: string;
    options: SelectOption[];
}
interface IndexProps extends PageProps {
    jenisKurikulum: {
        data: JenisKurikulum[];
        links: JenisKurikulumLink[];
        current_page: number;
        per_page: number;
    };
    prodi : Prodi[];
    currentPage: number;
    perPage: number;
}

export default function Index() {
    const { jenisKurikulum,prodi, currentPage, perPage } = usePage<IndexProps>().props;
    const { t } = useTranslation();

    const [isOpen, setIsOpen] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [filters, setFilters] = useState({
        prodi_id:  new URLSearchParams(window.location.search).get('prodi_id') ||'',
    });

    const { data, setData, post, put, processing, errors, reset } = useForm({
        id: 0 as number,
        kode: '',
        nama: '',
        prodi_id: new URLSearchParams(window.location.search).get('prodi_id') || '',
        status: true as boolean,
    });

    const filterConfigs: FilterConfig[] = [

        {
            id: 'prodi_id',
            label: 'Prodi',
            placeholder: 'Pilih Prodi',
            options: prodi.map((pro) => ({
                value: pro.id.toString(),
                label: `${pro.nama_prodi}`,
            })),
        },

    ];

    const handleFilterChange = (filterName: keyof typeof filters, value: string) => {
        setFilters((prevFilters) => ({
            ...prevFilters,
            [filterName]: value,
        }));
        const nextFilters = {
            ...filters,
            [filterName]: value,
        };
        setData('prodi_id', nextFilters.prodi_id);
        console.log('nextFilters', nextFilters.prodi_id);
        router.get(
            route('master-data.matakuliah.jenis-kurikulum.index'),
            {
                ...nextFilters,
            },
            {
                preserveState: true,
                replace: true,
            },
        );

    };


    const handleModalAdd = () => {
        const prodiIdFromUrl = new URLSearchParams(window.location.search).get('prodi_id') || '';
        const effectiveProdiId = (filters.prodi_id || data.prodi_id || prodiIdFromUrl).toString();
        if (!effectiveProdiId) {
            toast.info('Pilih Prodi terlebih dahulu');
            return;
        }
        setIsEdit(false);
        reset();
        setData({
            id: 0 as number,
            kode: '',
            nama: '',
            prodi_id: effectiveProdiId,
            status: true,
        });
        setIsOpen(true);
    };

    const handleModalEdit = (jk: JenisKurikulum) => {
        setIsEdit(true);
        setData({
            id: jk.id,
            kode: jk.kode,
            nama: jk.nama,
            // pastikan prodi_id ikut terkirim saat edit
            prodi_id: String((jk as any).prodi_id ?? filters.prodi_id ?? data.prodi_id ?? ''),
            status: Boolean(jk.status),
        });
        setIsOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

       const method = isEdit ? put : post;
        const url = isEdit
            ? route('master-data.matakuliah.jenis-kurikulum.update', data.id)
            : route('master-data.matakuliah.jenis-kurikulum.store');
        const successMessage = isEdit
            ? t('master_data.jenis_kurikulum.success.updated')
            : t('master_data.jenis_kurikulum.success.created');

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
            <Head title={t('master_data.jenis_kurikulum.title')} />
            <div className="w-full">
                <Header title={t('master_data.jenis_kurikulum.title')} subtitle={t('master_data.jenis_kurikulum.subtitle')}>
                    <Dialog open={isOpen} onOpenChange={setIsOpen}>
                        <DialogTrigger asChild>
                            <Button variant='outline' onClick={handleModalAdd}>
                                <PlusCircle className="size-4"/> <span className="hidden sm:inline-flex">{t('master_data.jenis_kurikulum.add_button')}</span>
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                                <DialogTitle>{isEdit ? t('master_data.jenis_kurikulum.edit_title') : t('master_data.jenis_kurikulum.create_title')}</DialogTitle>
                            </DialogHeader>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-4">
                                        <div>
                                            <Label htmlFor="kode">{t('master_data.jenis_kurikulum.form.kode')}</Label>
                                            <Input
                                                id="kode"
                                                type="text"
                                                value={data.kode.toString()}
                                                 onChange={e => setData('kode', e.target.value)}
                                                placeholder="kode contoh: MPB"
                                                required
                                            />
                                            {errors.kode && <p className="text-red-500 text-sm mt-1">{errors.kode}</p>}
                                        </div>
                                        <div>
                                            <Label htmlFor="nama">{t('master_data.jenis_kurikulum.form.nama')}</Label>
                                            <Input
                                                id="nama"
                                                value={data.nama}
                                                onChange={e => setData('nama', e.target.value)}
                                                placeholder="MPB"
                                                required
                                            />
                                            {errors.nama && <p className="text-red-500 text-sm mt-1">{errors.nama}</p>}
                                        </div>







                                    {/* Hidden input untuk memastikan prodi_id selalu terkirim */}
                                    <input type="hidden" name="prodi_id" value={filters.prodi_id || data.prodi_id} />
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
                        <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                            {filterConfigs.map((filter) => (
                                <ComboboxField
                                    key={filter.id}
                                    label={filter.label}
                                    placeholder={filter.placeholder}
                                    options={filter.options}
                                    value={filters[filter.id]}
                                    onChange={(value) => handleFilterChange(filter.id, value)}
                                    searchPlaceholder={`Cari ${filter.label.toLowerCase()}...`}
                                    emptyMessage={`${filter.label.toLowerCase()} Tidak ditemukan`}
                                />
                            ))}

                        </div>
                        <div className="mb-5">
                            <TableFilter
                                withFilterPage
                                currentPage={currentPage}
                                perPage={perPage}
                                url={route('master-data.matakuliah.jenis-kurikulum.index')}
                                placeholder={t('master_data.jenis_kurikulum.search_placeholder')}
                            />
                        </div>

                        <TableCard>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[80px] text-center">{t('master_data.jenis_kurikulum.table.kode')}</TableHead>

                                        <TableHead className="text-center">{t('master_data.jenis_kurikulum.table.nama')}</TableHead>

                                        <TableHead className="text-center">{t('master_data.jenis_kurikulum.table.status')}</TableHead>
                                        <TableHead className="w-[100px] text-center">{t('master_data.jenis_kurikulum.table.aksi')}</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {jenisKurikulum.data.length === 0 ? (
                                        <TableEmpty colSpan={7} message={t('common.empty_data')}/>
                                    ) : (
                                        jenisKurikulum.data.map((item) => (
                                            <TableRow key={item.id}>
                                                <TableCell className="text-center font-medium ">
                                                    {item.kode}
                                                </TableCell>
                                                <TableCell className="text-center font-medium ">
                                                    {item.nama}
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
