import React from "react";
import { Head, usePage, useForm } from "@inertiajs/react";
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import AppLayout from "@/layouts/app-layout";
import { Header } from "@/components/header";
import { Table,TableBody,TableEmpty,TableCell ,TableFilter, TableCard, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PageProps } from "@/types/index";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlusCircle, Save, X,Edit, CheckCircle2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { showSwal } from "@/utils/swal";
import { Switch } from "@/components/ui/switch";
import KurikulumTabs from '../kurikulumTabs';
import { MaxSks, MaxSksLink } from "@/types/master-data/matakuliah/max-sks";
import { Prodi } from "@/types/master-data/prodi";
import { Kelompok } from "@/types/master-data/kelompok";

interface IndexProps extends PageProps {
    maxSKS: {
        data: MaxSks[];
        links: MaxSksLink[];
        current_page: number;
        per_page: number;
    };
    prodi:Prodi[],
    kelompok:Kelompok[],
    currentPage: number;
    perPage: number;
}
export default function Index() {
  const { t } = useTranslation();
  const { maxSKS,prodi,kelompok, currentPage, perPage } = usePage<IndexProps>().props;
  const [isOpen, setIsOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        id: 0 as number,
        prodi_id: '',
        dari_ips: '0',
        sampai_ips: '0',
        sks: '0',
        kelompok_id: '',
        semester_pendek: false as boolean,
        status: false as boolean
    });

    const handleModalAdd = () => {
        setIsEdit(false);
        reset();
        setData({
            id: 0,
            prodi_id: '',
            dari_ips: '0',
            sampai_ips: '0',
            sks: '0',
            semester_pendek: false,
            kelompok_id: '',
            status: false,
        });
        setIsOpen(true);
    };

    const handleModalEdit = (item: MaxSks) => {
        setIsEdit(true);
        setData({
            id: Number(item.id),
            prodi_id: item.prodi_id,
            dari_ips: item.dari_ips,
            sampai_ips: item.sampai_ips,
            sks: item.sks,
            kelompok_id: item.kelompok_id,
            semester_pendek: Boolean(item.semester_pendek),
            status: Boolean(item.status),
        });
        setIsOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

       const method = isEdit ? put : post;
        const url = isEdit
            ? route('master-data.matakuliah.max-sks.update', data.id)
            : route('master-data.matakuliah.max-sks.store');
        const successMessage = isEdit
            ? t('master_data.max-sks.success.updated','Berhasil diupdate')
            : t('master_data.max-sks.success.created','Berhasil disimpan');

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
            <Head title={t('master_data.nilai.title','Max SKS')} />
            <div className="w-full">
                <Header title={t('master_data.nilai.title','Max SKS')} subtitle={t('master_data.nilai.subtitle','Max SKS')}>
                    <Dialog open={isOpen} onOpenChange={setIsOpen}>
                        <DialogTrigger asChild>
                            <Button variant='outline' onClick={handleModalAdd}>
                                <PlusCircle className="size-4"/> <span className="hidden sm:inline-flex">Tambah Max SKS</span>
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                                <DialogTitle>{isEdit ? "Edit Max SKS" : "Tambah Max SKS"}</DialogTitle>
                            </DialogHeader>
                            <form onSubmit={handleSubmit} className="space-y-6">
                               <div className="space-y-2">
                                  <Label htmlFor="prodi_id">Prodi</Label>
                                  <Select
                                  value={data.prodi_id.toString()}
                                  onValueChange={(value) => setData('prodi_id', value)}
                                  >
                                  <SelectTrigger id="prodi_id">
                                      <SelectValue placeholder="- Pilih Prodi -" />
                                  </SelectTrigger>
                                  <SelectContent>
                                      {prodi.map((item) => (
                                          <SelectItem key={item.id} value={item.id.toString()}>{item.nama_prodi}</SelectItem>
                                      ))}
                                  </SelectContent>
                                  </Select>
                                  <p className="text-red-500 text-xs">{errors.prodi_id}</p>
                              
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="sks_tatap_muka">Dari IPS</Label>
                                    <Input
                                    id="dari_ips"
                                    type="text"
                                    value={data.dari_ips}
                                    onChange={(e) => setData('dari_ips', e.target.value)}
                                    
                                    />
                                    <p className="text-red-500 text-xs">{errors.dari_ips}</p>

                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="sks_praktikum">Sampai IPS</Label>
                                    <Input
                                    id="sampai_ips"
                                    type="number"
                                    value={data.sampai_ips}
                                    onChange={(e) => setData('sampai_ips', e.target.value)}
                                    
                                    />
                                    <p className="text-red-500 text-xs">{errors.sampai_ips}</p>

                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="sks">Max SKS</Label>
                                    <Input
                                    id="sks"
                                    type="number"
                                    value={data.sks}
                                    onChange={(e) => setData('sks', e.target.value)}
                                    
                                    />
                                    <p className="text-red-500 text-xs">{errors.sks}</p>

                                </div>
                              </div>
                                <div className="space-y-2">
                                  <Label htmlFor="kelompok_id">Prodi</Label>
                                  <Select
                                  value={data.kelompok_id.toString()}
                                  onValueChange={(value) => setData('kelompok_id', value)}
                                  >
                                  <SelectTrigger id="kelompok_id">
                                      <SelectValue placeholder="- Pilih Kelompok -" />
                                  </SelectTrigger>
                                  <SelectContent>
                                      {kelompok.map((item) => (
                                          <SelectItem key={item.id} value={item.id.toString()}>{item.nama}</SelectItem>
                                      ))}
                                  </SelectContent>
                                  </Select>
                                  <p className="text-red-500 text-xs">{errors.kelompok_id}</p>
                              
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                                <div className="space-y-4">
                                    
                                    <div className="flex flex-col gap-2">
                                        <Label>Semester Pendek</Label>
                                        <Switch
                                            checked={data.semester_pendek === true}
                                            onCheckedChange={checked => setData('semester_pendek', checked ? true : false)}
                                        />
                                        <p className="text-red-500 text-xs">{errors.semester_pendek}</p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    
                                    <div className="flex flex-col gap-2">
                                        <Label>{t('form.status')}</Label>
                                        <Switch
                                            checked={data.status === true}
                                            onCheckedChange={checked => setData('status', checked ? true : false)}
                                        />
                                        <p className="text-red-500 text-xs">{errors.status}</p>
                                    </div>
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
                                url={route('master-data.matakuliah.max-sks.index')}
                                placeholder='cari sks'
                            />
                        </div>

                        <TableCard>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[80px] text-center">#</TableHead>
                                        <TableHead className="w-[100px] text-center">Prodi</TableHead>
                                        <TableHead className="text-center">Kelompok</TableHead>
                                        <TableHead className="text-center">Semester Pendek</TableHead>
                                        <TableHead className="text-center">Dari Ips</TableHead>
                                        <TableHead className="text-center">Sampai Ips</TableHead>
                                        <TableHead className="text-center">Max SKS</TableHead>
                                        
                                        <TableHead className="text-center">Status</TableHead>
                                        <TableHead className="w-[100px] text-center">Aksi</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {maxSKS.data.length === 0 ? (
                                        <TableEmpty colSpan={9} message={t('common.empty_data')}/>
                                    ) : (
                                        maxSKS.data.map((item ,index) => (
                                            <TableRow key={item.id}>
                                              <TableCell className="text-center">
                                                {++index + (maxSKS.current_page - 1) * maxSKS.per_page}
                                              </TableCell>
                                                <TableCell className="text-center font-medium ">
                                                    {item.prodi?.nama_prodi}
                                                </TableCell>
                                                 <TableCell className="text-center font-medium ">
                                                    {item.kelompok?.nama}
                                                </TableCell>
                                                <TableCell className="text-center py-2 align-center px-2">
                                                    <div className="flex justify-center space-x-2">
                                                        {item.semester_pendek ? <CheckCircle2 className="text-green-500" /> : <X  className="text-red-600" />}
                                                    </div>
                                                </TableCell>
                                                <TableCell className="text-center">

                                                  {item.dari_ips}
                                                  </TableCell>
                                                <TableCell className="text-center">
                                                  {item.sampai_ips}
                                                </TableCell>
                                                <TableCell className="font-medium text-center">
                                                    <div className="flex justify-center space-x-2">
                                                  {item.sks }
                                                  </div>
                                                  </TableCell>
                                                <TableCell className="font-medium text-center">
                                                    <div className="flex justify-center space-x-2">
                                                  {item.status ? <CheckCircle2 className="text-green-500" /> : <X  className="text-red-600" />}
                                                  </div>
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

