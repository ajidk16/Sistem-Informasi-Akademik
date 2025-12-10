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
import { Prodi } from "@/types/master-data/prodi";
import { KehadiranSKS,KehadiranSKSLink } from "@/types/master-data/matakuliah/kehadiran-sks";

interface IndexProps extends PageProps {
    kehadiranSKS: {
        data: KehadiranSKS[];
        links: KehadiranSKSLink[];
        current_page: number;
        per_page: number;
    };
    prodi:Prodi[],

    currentPage: number;
    perPage: number;
}
export default function Index() {
  const { t } = useTranslation();
  const { kehadiranSKS,prodi, currentPage, perPage } = usePage<IndexProps>().props;
  const [isOpen, setIsOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        id: 0 as number,
        prodi_id: '',
        sks: 0,
        kehadiran: 0,
        maksimum_absen: 0,
        status: false as boolean
    });

    const handleModalAdd = () => {
        setIsEdit(false);
        reset();
        setData({
            id: 0,
            prodi_id: '',
            sks: 0,
            kehadiran: 0,
            maksimum_absen: 0,
            status: false,
        });
        setIsOpen(true);
    };

    const handleModalEdit = (item: KehadiranSKS) => {
        setIsEdit(true);
        setData({
            id: Number(item.id),
            prodi_id: item.prodi_id,
            sks: item.sks,
            kehadiran: item.kehadiran,
            maksimum_absen: item.maksimum_absen,
            status: Boolean(item.status),
        });
        setIsOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

       const method = isEdit ? put : post;
        const url = isEdit
            ? route('master-data.matakuliah.kehadiran-sks.update', data.id)
            : route('master-data.matakuliah.kehadiran-sks.store');
        const successMessage = isEdit
            ? t('master_data.kehadiran-sks.success.updated','Berhasil diupdate')
            : t('master_data.kehadiran-sks.success.created','Berhasil disimpan');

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
            <Head title="Kehadiran SKS" />
            <div className="w-full">
                <Header title="Kehadiran SKS" subtitle="Kehadiran SKS">
                    <Dialog open={isOpen} onOpenChange={setIsOpen}>
                        <DialogTrigger asChild>
                            <Button variant='outline' onClick={handleModalAdd}>
                                <PlusCircle className="size-4"/> <span className="hidden sm:inline-flex">Tambah Kehadiran SKS</span>
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                                <DialogTitle>{isEdit ? "Edit Kehadiran SKS" : "Tambah Kehadiran SKS"}</DialogTitle>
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
                                    <Label htmlFor="sks_tatap_muka">SKS</Label>
                                    <Input
                                    id="sks"
                                    type="text"
                                    value={Number(data.sks)}
                                                onChange={e => setData('sks', Number(e.target.value.replace(/\D/g, '')))}
                                    
                                    />
                                    <p className="text-red-500 text-xs">{errors.sks}</p>

                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="sks_praktikum">Kehadiran</Label>
                                    <Input
                                    id="sampai_ips"
                                    type="text"
                                    value={Number(data.kehadiran)}
                                    onChange={(e) => setData('kehadiran', Number(e.target.value.replace(/\D/g, '')))}
                                    
                                    />
                                    <p className="text-red-500 text-xs">{errors.kehadiran}</p>

                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="sks">Maksimum Absen</Label>
                                    <Input
                                    id="sks"
                                    type="text"
                                    value={Number(data.maksimum_absen)}
                                    onChange={(e) => setData('maksimum_absen', Number(e.target.value.replace(/\D/g, '')))}
                                    
                                    />
                                    <p className="text-red-500 text-xs">{errors.maksimum_absen}</p>

                                </div>
                              </div>
                               
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                                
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
                                url={route('master-data.matakuliah.kehadiran-sks.index')}
                                placeholder='cari kehadiran sks'
                            />
                        </div>

                        <TableCard>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[80px] text-center">#</TableHead>
                                        <TableHead className="w-[100px] text-center">Prodi</TableHead>
                                       
                                        <TableHead className="text-center">SKS</TableHead>
                                        <TableHead className="text-center">Kehadiran</TableHead>
                                        <TableHead className="text-center">Maksimum Absen</TableHead>
                                       
                                        
                                        <TableHead className="text-center">Status</TableHead>
                                        <TableHead className="w-[100px] text-center">Aksi</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {kehadiranSKS.data.length === 0 ? (
                                        <TableEmpty colSpan={7} message={t('common.empty_data')}/>
                                    ) : (
                                        kehadiranSKS.data.map((item ,index) => (
                                            <TableRow key={item.id}>
                                              <TableCell className="text-center">
                                                {++index + (kehadiranSKS.current_page - 1) * kehadiranSKS.per_page}
                                              </TableCell>
                                                <TableCell className="text-center font-medium ">
                                                    {item.prodi?.nama_prodi}
                                                </TableCell>
                                                
                                               
                                                <TableCell className="text-center">

                                                  {item.sks}
                                                  </TableCell>
                                                <TableCell className="text-center">
                                                  {item.kehadiran}
                                                </TableCell>
                                                <TableCell className="font-medium text-center">
                                                    <div className="flex justify-center space-x-2">
                                                  {item.maksimum_absen }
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

