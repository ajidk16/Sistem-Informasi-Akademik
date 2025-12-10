import React from "react";
import { Head, usePage, useForm } from "@inertiajs/react";
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import AppLayout from "@/layouts/app-layout";
import { Header } from "@/components/header";
import { Table,TableBody,TableEmpty,TableCell ,TableFilter, TableCard, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { PageProps } from "@/types/index";
import { Button } from '@/components/ui/button';
import { PlusCircle, Save, X,Edit, CheckCircle2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { showSwal } from "@/utils/swal";
import { Switch } from "@/components/ui/switch";
import { Textarea } from '@/components/ui/textarea'
import KurikulumTabs from '../kurikulumTabs';
import { Nilai, NilaiLink } from "@/types/master-data/matakuliah/nilai";



interface IndexProps extends PageProps {
    nilai: {
        data: Nilai[];
        links: NilaiLink[];
        current_page: number;
        per_page: number;
    };
    currentPage: number;
    perPage: number;
}

export default function Index() {
    const { nilai, currentPage, perPage } = usePage<IndexProps>().props;
    const { t } = useTranslation();

    const [isOpen, setIsOpen] = useState(false);
    const [isEdit, setIsEdit] = useState(false);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        id: 0 as number,
        nilai: '',
        bobot: '',
        lulus: false as boolean,
        nilai_min: '',
        nilai_max: '',
        hitung_ipk: false as boolean,
        remedial: false as boolean,
        keterangan: '',
        status: false as boolean
    });

    const handleModalAdd = () => {
        setIsEdit(false);
        reset();
        setData({
            id: 0,
            nilai: '',
            bobot: '',
            lulus: true,
            nilai_min: '',
            nilai_max: '',
            hitung_ipk: false,
            remedial: false,
            keterangan: '',
            status: false,
        });
        setIsOpen(true);
    };

    const handleModalEdit = (item: Nilai) => {
        setIsEdit(true);
        console.log(item)
        setData({
            id: Number(item.id),
            nilai: item.nilai,
            bobot: item.bobot,
            lulus: Boolean(item.lulus),
            nilai_min: item.nilai_min,
            nilai_max: item.nilai_max,
            hitung_ipk: Boolean(item.hitung_ipk),
            remedial: Boolean(item.remedial),
            keterangan: item.keterangan,
            status: Boolean(item.status),
        });
        setIsOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

       const method = isEdit ? put : post;
        const url = isEdit
            ? route('master-data.matakuliah.nilai.update', data.id)
            : route('master-data.matakuliah.nilai.store');
        const successMessage = isEdit
            ? t('master_data.nilai.success.updated')
            : t('master_data.nilai.success.created');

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
            <Head title={t('master_data.nilai.title')} />
            <div className="w-full">
                <Header title={t('master_data.nilai.title')} subtitle={t('master_data.nilai.subtitle')}>
                    <Dialog open={isOpen} onOpenChange={setIsOpen}>
                        <DialogTrigger asChild>
                            <Button variant='outline' onClick={handleModalAdd}>
                                <PlusCircle className="size-4"/> <span className="hidden sm:inline-flex">{t('master_data.nilai.add_button')}</span>
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                                <DialogTitle>{isEdit ? t('master_data.nilai.edit_title') : t('master_data.nilai.create_title')}</DialogTitle>
                            </DialogHeader>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <Label htmlFor="urutan">{t('master_data.nilai.form.nilai')}</Label>
                                            <Input
                                                id="urutan"
                                                type="text"
                                                value={data.nilai.toString()}
                                                onChange={e => {
                                                   
                                                    setData('nilai', e.target.value);
                                                    
                                                }}
                                                placeholder="masukan nilai A"
                                                required
                                            />
                                            {errors.nilai && <p className="text-red-500 text-sm mt-1">{errors.nilai}</p>}
                                        </div>
                                        <div>
                                            <Label htmlFor="bobot">{t('master_data.nilai.form.bobot')}</Label>
                                            <Input
                                                id="bobot"
                                                type="text"
                                                min="0"
                                                value={data.bobot}
                                                onChange={e => {
                                                    setData('bobot', e.target.value);
                                                }}
                                                placeholder="0"
                                                required
                                            />
                                            {errors.bobot && <p className="text-red-500 text-sm mt-1">{errors.bobot}</p>}
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <Label htmlFor="urutan">{t('master_data.nilai.form.nilai_min')}</Label>
                                            <Input
                                                id="nilai_min"
                                                type="text"
                                                value={data.nilai_min.toString()}
                                                onChange={e => {
                                                   
                                                    setData('nilai_min', e.target.value);
                                                    
                                                }}
                                                placeholder="masukan nilai 100"
                                                required
                                            />
                                            {errors.nilai && <p className="text-red-500 text-sm mt-1">{errors.nilai}</p>}
                                        </div>
                                        <div>
                                            <Label htmlFor="bobot">{t('master_data.nilai.form.nilai_max')}</Label>
                                            <Input
                                                id="nilai_max"
                                                type="text"
                                                min="0"
                                                value={data.nilai_max}
                                                onChange={e => {
                                                    setData('nilai_max', e.target.value);
                                                }}
                                                placeholder="0"
                                                required
                                            />
                                            {errors.bobot && <p className="text-red-500 text-sm mt-1">{errors.nilai_max}</p>}
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                                      <div className="flex flex-col gap-2">
                                          <Label>Lulus ?</Label>
                                          <Checkbox
                                              id="gunakan_nim_sementara"
                                              checked={data.lulus}
                                              onCheckedChange={(checked) => setData('lulus', Boolean(checked))}
                                          />
                                          <p className="text-red-500 text-xs">{errors.lulus}</p>
                                      </div>
                                      <div className="flex flex-col gap-2">
                                          <Label>Hitung Dalam IPK ?</Label>
                                          <Checkbox
                                              id="gunakan_nim_sementara"
                                              checked={data.hitung_ipk}
                                              onCheckedChange={(checked) => setData('hitung_ipk', Boolean(checked))}
                                          />
                                          <p className="text-red-500 text-xs">{errors.hitung_ipk}</p>
                                      </div>
                                       <div className="flex flex-col gap-2">
                                          <Label>bisa remedial ?</Label>
                                          <Checkbox
                                              id="gunakan_nim_sementara"
                                              checked={data.remedial}
                                              onCheckedChange={(checked) => setData('remedial', Boolean(checked))}
                                          />
                                          <p className="text-red-500 text-xs">{errors.remedial}</p>
                                      </div>
                                    </div>
                                   
                                    <div className="mb-4 flex flex-col gap-2">
                                                                              <Label>Keterangan </Label>
                                        <Textarea value={data.keterangan} onChange={(e) => setData('keterangan', e.target.value)} placeholder='Masukkan Keterangan'/>
                                                                              <p className="text-red-500 text-xs">{errors.keterangan}</p>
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
                                url={route('master-data.matakuliah.nilai.index')}
                                placeholder={t('master_data.nilai.search_placeholder')}
                            />
                        </div>

                        <TableCard>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[80px] text-center">{t('master_data.nilai.table.nilai')}</TableHead>
                                        <TableHead className="w-[100px] text-center">{t('master_data.nilai.table.bobot')}</TableHead>
                                        <TableHead className="text-center">{t('master_data.nilai.table.lulus')}</TableHead>
                                        <TableHead className="text-center">{t('master_data.nilai.table.nilai_min')}</TableHead>
                                        <TableHead className="text-center">{t('master_data.nilai.table.nilai_max')}</TableHead>
                                        <TableHead className="text-center">{t('master_data.nilai.table.hitung_ipk')}</TableHead>
                                        <TableHead className="text-center">Remedial</TableHead>
                                        <TableHead className="text-center">{t('master_data.nilai.table.keterangan')}</TableHead>
                                        <TableHead className="text-center">{t('master_data.nilai.table.status')}</TableHead>
                                        <TableHead className="w-[100px] text-center">{t('master_data.nilai.table.aksi')}</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {nilai.data.length === 0 ? (
                                        <TableEmpty colSpan={7} message={t('common.empty_data')}/>
                                    ) : (
                                        nilai.data.map((item) => (
                                            <TableRow key={item.id}>
                                                <TableCell className="text-center font-medium ">
                                                    {item.nilai}
                                                </TableCell>
                                                <TableCell className="text-center font-medium ">
                                                    {item.bobot}
                                                </TableCell>
                                                <TableCell className="text-center py-2 align-center px-2">
                                                    <div className="flex justify-center space-x-2">
                                                        {item.lulus ? <CheckCircle2 className="text-green-500" /> : <X  className="text-red-600" />}
                                                    </div>
                                                </TableCell>
                                                <TableCell className="text-center">

                                                  {item.nilai_min}
                                                  </TableCell>
                                                <TableCell className="text-center">
                                                  {item.nilai_max}
                                                </TableCell>
                                                <TableCell className="font-medium text-center">
                                                    <div className="flex justify-center space-x-2">
                                                  {item.hitung_ipk ? <CheckCircle2 className="text-green-500" /> : <X  className="text-red-600" />}
                                                  </div>
                                                  </TableCell>
                                                <TableCell className="font-medium text-center">
                                                    <div className="flex justify-center space-x-2">
                                                  {item.remedial ? <CheckCircle2 className="text-green-500" /> : <X  className="text-red-600" />}
                                                  </div>
                                                </TableCell>
                                                <TableCell className="text-center">{item.keterangan}</TableCell>
                                              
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
