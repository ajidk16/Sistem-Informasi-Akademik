import React, { useCallback } from 'react';
import { Head, usePage, useForm, router } from '@inertiajs/react';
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
import { Kurikulum, KurikulumLink } from "@/types/master-data/matakuliah/kurikulum";
import { TahunAkademik } from "@/types/kabaa/tahun-akademik";
import { ComboboxField } from '@/components/shared/combobox-field';
import { Prodi } from '@/types/master-data/prodi';



interface IndexProps extends PageProps {
    kurikulum: {
        data: Kurikulum[];
        links: KurikulumLink[];
        current_page: number;
        per_page: number;
    };
    prodi: Prodi[];
    tahunAkademik: TahunAkademik[];
    currentPage: number;
    perPage: number;
}

export default function Index() {
    const { kurikulum,tahunAkademik,prodi, currentPage, perPage } = usePage<IndexProps>().props;
    const { t } = useTranslation();

    const [isOpen, setIsOpen] = useState(false);
    const [isEdit, setIsEdit] = useState(false);

    const { data, setData, post, put, processing, errors, reset } = useForm({

        id: 0 as number,
        prodi_id:  new URLSearchParams(window.location.search).get('prodi_id') || '',
        kode: '',
        sk: '',
        nama: '',
        tahun_akademik_id: 0,
        nama_sesi: '',
        jml_sesi: 2,
        sks_wajib: 0,
        sks_pilihan: 0,
        total_sks: 0,
        status: false as boolean,
        finalisasi_oleh_dosen: false as boolean,
    });

    const handleModalAdd = () => {
        const prodiId = data?.prodi_id;

        // validasi: kosong, null, undefined, '   '
        if (!String(prodiId ?? '').trim()) {
            showSwal({
                title: "Info",
                text: "Prodi harus dipilih dulu",
                icon: "info",
                showConfirmButton: false,
                timer: 1500,
            });


            return;
        }
        setIsEdit(false);
        reset();
        setData({
            id: 0,
            prodi_id:data.prodi_id,
            kode: '',
            sk: '',
            nama: '',
            tahun_akademik_id: 0,
            nama_sesi: '',
            jml_sesi: 2,
            sks_wajib: 0,
            sks_pilihan: 0,
            total_sks: 0,
            status: true,
            finalisasi_oleh_dosen: false,
        });
        setIsOpen(true);

    };

    const handleModalEdit = (item: Kurikulum) => {
        setIsEdit(true);
        setData({
            id: Number(item.id),
            prodi_id: item.prodi_id,
            kode: item.kode,
            sk: item.sk,
            nama: item.nama,
            tahun_akademik_id: Number(item.tahun_akademik_id),
            nama_sesi: item.nama_sesi,
            jml_sesi: Number(item.jml_sesi),
            sks_wajib: Number(item.sks_wajib),
            sks_pilihan: Number(item.sks_pilihan),
            total_sks: Number(item.total_sks),
            status: Boolean(item.status),
            finalisasi_oleh_dosen: Boolean(item.finalisasi_oleh_dosen),
        });
        setIsOpen(true);
    };

    // const handleDelete = (id: number, nama: string) => {
    //     showSwal({
    //         title: t('form.confirm_delete'),
    //         text: `${t('form.confirm_delete_message')} "${nama}"?`,
    //         icon: "warning",
    //         showCancelButton: true,
    //         confirmButtonColor: "#d33",
    //         cancelButtonColor: "#3085d6",
    //         confirmButtonText: t('form.delete'),
    //         cancelButtonText: t('form.cancel'),
    //     }).then((result) => {
    //         if (result.isConfirmed) {
    //             router.delete(route('master-data.matakuliah.kurikulum.destroy', id), {
    //                 onSuccess: () => {
    //                     showSwal({
    //                         title: t('form.success'),
    //                         text: t('master_data.kurikulum.success.deleted'),
    //                         icon: "success",
    //                         showConfirmButton: false,
    //                         timer: 1500,
    //                     });
    //                 },
    //                 onError: (errors: Record<string, string>) => {
    //                     console.error('Error:', errors);
    //                     showSwal({
    //                         title: t('form.error'),
    //                         text: t('form.delete_error'),
    //                         icon: "error",
    //                     });
    //                 }
    //             });
    //         }
    //     });
    // };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

       const method = isEdit ? put : post;
        const url = isEdit
            ? route('master-data.matakuliah.kurikulum.update', data.id)
            : route('master-data.matakuliah.kurikulum.store');
        const successMessage = isEdit
            ? t('master_data.kurikulum.success.updated')
            : t('master_data.kurikulum.success.created');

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
    const handleFilterChange = (filterName:string, value:string) => {
        // 1️⃣ Update data lokal Inertia (biar reaktif)
        setData(filterName, value);

        // 2️⃣ Ambil parameter URL sekarang
        const searchParams = new URLSearchParams(window.location.search);

        // 3️⃣ Set / update filter yang baru
        if (value) {
            searchParams.set(filterName, value);
        } else {
            searchParams.delete(filterName); // hapus kalau kosong/null
        }

        // 4️⃣ Konversi ke object sebelum dikirim ke router.get
        const paramsObject = Object.fromEntries(searchParams.entries());

        // 5️⃣ Refresh halaman dengan filter baru
        router.get(window.location.pathname, paramsObject, {
            preserveState: true,
            replace: true,
        });
    };

    return (
        <>
            <Head title={t('master_data.kurikulum.title')} />
            <div className="w-full">
                <Header title={t('master_data.kurikulum.title')} subtitle={t('master_data.kurikulum.subtitle')}>
                    <Button variant='outline' onClick={handleModalAdd}>
                        <PlusCircle className="size-4"/> <span className="hidden sm:inline-flex">{t('master_data.kurikulum.add_button')}</span>
                    </Button>
                </Header>

                {/* Tabs */}
                <div className="border-b border-gray-200 mb-6">
                    <KurikulumTabs active={route().current() || ''} />
                </div>

                <div className="w-full">
                    <div className="p-6">
                        <div className="space-y-4">
                            <ComboboxField
                                label="Fakultas "
                                name="prodi_id"
                                options={prodi.map((d) => ({
                                    value: d.id.toString(),
                                    label: d.nama_prodi,
                                }))}
                                onChange={(value) => handleFilterChange('prodi_id', value)}
                                value={data.prodi_id}
                            />
                        </div>
                        <div className="mb-5">
                            <TableFilter
                                withFilterPage
                                currentPage={currentPage}
                                perPage={perPage}
                                url={route('master-data.matakuliah.kurikulum.index')}
                                placeholder={t('master_data.kurikulum.search_placeholder')}
                            />
                        </div>

                        <TableCard>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[80px] text-center">{t('master_data.kurikulum.table.kode')}</TableHead>
                                        <TableHead>{t('master_data.kurikulum.table.kurikulum')}</TableHead>
                                        <TableHead className="text-center">{t('master_data.kurikulum.table.sesi')}</TableHead>
                                        <TableHead className="text-center">{t('master_data.kurikulum.table.jml_tahun')}</TableHead>
                                        <TableHead className="text-center">{t('master_data.kurikulum.table.sks_wajib')}</TableHead>
                                        <TableHead className="text-center">{t('master_data.kurikulum.table.sks_pilihan')}</TableHead>
                                        <TableHead className="text-center">{t('master_data.kurikulum.table.jml_sks_mk')}</TableHead>
                                        <TableHead className="text-center">{t('master_data.kurikulum.table.status')}</TableHead>
                                        <TableHead className="w-[100px] text-center">{t('master_data.kurikulum.table.aksi')}</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                {kurikulum.data.length === 0 ? (
                                    <TableEmpty colSpan={9} message={t('common.empty_data')}/>
                                ) : (
                                    kurikulum.data.map((item) => (
                                        <TableRow key={item.id}>
                                            <TableCell className="text-center font-medium text-yellow-600 bg-yellow-50">
                                                {item.kode}
                                            </TableCell>
                                            <TableCell className="font-medium">{item.nama}</TableCell>
                                            <TableCell className="text-center">{item.nama_sesi}</TableCell>
                                            <TableCell className="text-center">{item.jml_sesi}</TableCell>
                                            <TableCell className="text-center">{item.sks_wajib}</TableCell>
                                            <TableCell className="text-center">{item.sks_pilihan}</TableCell>
                                            <TableCell className="text-center">{item.sks_wajib}</TableCell>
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
                                                        title="Edit"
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
                <Dialog open={isOpen} onOpenChange={setIsOpen}>

                    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                            <DialogTitle>{isEdit ? t('master_data.kurikulum.edit_title') : t('master_data.kurikulum.create_title')}</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <Label className="mb-2" htmlFor="kode">{t('master_data.kurikulum.form.kode')} *</Label>
                                        <Input
                                            id="kode"
                                            value={data.kode}
                                            onChange={(e) => setData('kode', e.target.value)}
                                            placeholder={t('master_data.kurikulum.form.kode_placeholder')}
                                            required
                                        />
                                        {errors.kode && <p className="text-red-500 text-sm mt-1">{errors.kode}</p>}
                                    </div>

                                    <div>
                                        <Label className="mb-2" htmlFor="sk">{t('master_data.kurikulum.form.sk_kurikulum')} *</Label>
                                        <Input
                                            id="sk"
                                            value={data.sk}
                                            onChange={(e) => setData('sk', e.target.value)}
                                            placeholder={t('master_data.kurikulum.form.sk_kurikulum_placeholder')}
                                            required
                                        />
                                        {errors.sk && <p className="text-red-500 text-sm mt-1">{errors.sk}</p>}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <Label className="mb-2" htmlFor="tahun_akademik_id">{t('master_data.kurikulum.form.mulai_tahun')} *</Label>
                                        <Select
                                            value={data.tahun_akademik_id ? String(data.tahun_akademik_id) : ''}
                                            onValueChange={value => setData('tahun_akademik_id', Number(value))}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder={t('master_data.kurikulum.form.mulai_tahun_placeholder')} />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {tahunAkademik.length === 0 ? (
                                                    <SelectItem value="" disabled>
                                                        {t('common.empty_data')}
                                                    </SelectItem>
                                                ) : (
                                                    tahunAkademik.map((ta: TahunAkademik) => (
                                                        <SelectItem key={ta.id} value={String(ta.id)}>
                                                            {ta.nama_tahun_akademik}
                                                        </SelectItem>
                                                    ))
                                                )}
                                            </SelectContent>
                                        </Select>
                                        {errors.tahun_akademik_id && <p className="text-red-500 text-sm mt-1">{errors.tahun_akademik_id}</p>}
                                    </div>

                                    <div>
                                        <Label className="mb-2" htmlFor="nama">{t('master_data.kurikulum.form.nama_kurikulum')} *</Label>
                                        <Input
                                            id="nama"
                                            value={data.nama}
                                            onChange={(e) => setData('nama', e.target.value)}
                                            placeholder={t('master_data.kurikulum.form.nama_kurikulum_placeholder')}
                                            required
                                        />
                                        {errors.nama && <p className="text-red-500 text-sm mt-1">{errors.nama}</p>}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <Label className="mb-2" htmlFor="nama_sesi">{t('master_data.kurikulum.form.nama_sesi')} *</Label>
                                        <Input
                                            id="nama_sesi"
                                            value={data.nama_sesi}
                                            onChange={(e) => setData('nama_sesi', e.target.value)}
                                            placeholder={t('master_data.kurikulum.form.nama_sesi_placeholder')}
                                            required
                                        />
                                        {errors.nama_sesi && <p className="text-red-500 text-sm mt-1">{errors.nama_sesi}</p>}
                                    </div>

                                    <div>
                                        <Label className="mb-2" htmlFor="jml_sesi">{t('master_data.kurikulum.form.jml_sesi')} *</Label>
                                        <Input
                                            id="jml_sesi"
                                            type="number"
                                            min="1"
                                            value={data.jml_sesi}
                                            onChange={(e) => setData('jml_sesi', parseInt(e.target.value))}
                                            placeholder="2"
                                            required
                                        />
                                        {errors.jml_sesi && <p className="text-red-500 text-sm mt-1">{errors.jml_sesi}</p>}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div>
                                        <Label className="mb-2" htmlFor="sks_wajib">{t('master_data.kurikulum.form.sks_wajib')} *</Label>
                                        <Input
                                            id="sks_wajib"
                                            type="number"
                                            min="0"
                                            value={data.sks_wajib}
                                            onChange={(e) => setData('sks_wajib', parseInt(e.target.value))}
                                            placeholder="0"
                                            required
                                        />
                                        {errors.sks_wajib && <p className="text-red-500 text-sm mt-1">{errors.sks_wajib}</p>}
                                    </div>

                                    <div>
                                        <Label className="mb-2" htmlFor="sks_pilihan">{t('master_data.kurikulum.form.sks_pilihan')} *</Label>
                                        <Input
                                            id="sks_pilihan"
                                            type="number"
                                            min="0"
                                            value={data.sks_pilihan}
                                            onChange={(e) => setData('sks_pilihan', parseInt(e.target.value))}
                                            placeholder="0"
                                            required
                                        />
                                        {errors.sks_pilihan && <p className="text-red-500 text-sm mt-1">{errors.sks_pilihan}</p>}
                                    </div>

                                    <div>
                                        <Label className="mb-2" htmlFor="total_sks">{t('master_data.kurikulum.form.total_sks')} *</Label>
                                        <Input
                                            id="total_sks"
                                            type="number"
                                            min="0"
                                            value={data.total_sks}
                                            onChange={(e) => setData('total_sks', parseInt(e.target.value))}
                                            placeholder="146"
                                            required
                                        />
                                        {errors.total_sks && <p className="text-red-500 text-sm mt-1">{errors.total_sks}</p>}
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>{t('form.status')}</Label>
                                        <Switch
                                            checked={data.status === true}
                                            onCheckedChange={checked => setData('status', checked ? true : false)}
                                        />
                                        <p className="text-red-500 text-xs">{errors.status}</p>
                                    </div>

                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>{t('master_data.kurikulum.form.finalisasi_dosen_label')}</Label>
                                        <Switch
                                            checked={data.finalisasi_oleh_dosen === true}
                                            onCheckedChange={checked => setData('finalisasi_oleh_dosen', checked ? true : false)}
                                        />
                                        <p className="text-red-500 text-xs">{errors.finalisasi_oleh_dosen}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex  space-x-2 pt-4">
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
            </div>
        </>
    );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
