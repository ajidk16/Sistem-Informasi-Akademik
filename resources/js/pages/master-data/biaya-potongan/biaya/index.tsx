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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { showSwal } from "@/utils/swal";
import { formatCurrencyInput, usePermissionsMap } from '@/utils';

import BiayaTabs from '../biayaTabs';
import { BiayaPotongan, BiayaPotonganLink } from "@/types/master-data/biaya/biaya-potongan";
import { Rekening } from "@/types/master-data/rekening";

interface IndexProps extends PageProps {
    biaya_potongan: {
          data: BiayaPotongan[];
          links: BiayaPotonganLink[];
          current_page: number,
          per_page: number;
        };
    rekening: Rekening[];
    currentPage: number;
    perPage: number;
}

export default function Index() {
    const { biaya_potongan, rekening, currentPage, perPage } = usePage<IndexProps>().props;
    const { t } = useTranslation();

    const [isOpen, setIsOpen] = useState(false);
    const [isEdit, setIsEdit] = useState(false);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        id: 0,
        urutan: '',
        nama: '',
        m_rekening_id: 0,
        jenis_transaksi: 1, // Default to Biaya
        baris: '',
        tampilkan_detail: 0,
        denda: 0,
        jumlah_default: '',
        besar_default: '',
        potong_beasiswa: 0,
        penambahan_bipot: 0,
        status: 1,
        keterangan: '',
        open: false as boolean
    });
    const permissions = usePermissionsMap([
        'master-data.biaya.potongan.create',
        'master-data.biaya.potongan.update',
        'master-data.biaya.potongan.delete',
    ]);

    const handleModalAdd = () => {
        // Reset form ke nilai default saat membuka modal add
        setIsEdit(false);
        reset();
        setData({
            id: 0,
            urutan: '',
            nama: '',
            m_rekening_id: 0,
            jenis_transaksi: 1, // Default to Biaya
            baris: '',
            tampilkan_detail: 0,
            denda: 0,
            jumlah_default: '',
            besar_default: '',
            potong_beasiswa: 0,
            penambahan_bipot: 0,
            status: 1,
            keterangan: '',
            open: false as boolean
        });
        setIsOpen(true);
    };

    const handleModalEdit = (item: BiayaPotongan) => {
        setIsEdit(true);
        setData({
            id: item.id,
            urutan: item.urutan.toString(),
            nama: item.nama,
            m_rekening_id: item.m_rekening_id || 0,
            jenis_transaksi: item.jenis_transaksi,
            baris: item.baris.toString(),
            tampilkan_detail: item.tampilkan_detail,
            denda: item.denda,
            jumlah_default: item.jumlah_default.toString(),
            besar_default: item.besar_default.toString(),
            potong_beasiswa: item.potong_beasiswa,
            penambahan_bipot: item.penambahan_bipot,
            status: item.status,
            keterangan: item.keterangan || '',
            open: false as boolean
        });
        setIsOpen(true);
    };



    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (isEdit) {
            put(route('master-data.biaya-potongan.biaya.update', data.id), {
                onSuccess: () => {
                    showSwal({
                        title: t('form.success'),
                        text: t('master_data.biaya_potongan.success.updated'),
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
            post(route('master-data.biaya-potongan.biaya.store'), {
                onSuccess: () => {
                    showSwal({
                        title: t('form.success'),
                        text: t('master_data.biaya_potongan.success.created'),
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
            <Head title={t('master_data.biaya_potongan.label')} />
            <div className="w-full">
                <Header title={t('master_data.biaya_potongan.label')} subtitle={t('master_data.biaya_potongan.subtitle')}>
                    <Dialog open={isOpen} onOpenChange={setIsOpen}>

                        <DialogTrigger asChild>
                        {(permissions['master-data.biaya.potongan.create'] ) && (
                            <Button variant='outline' onClick={handleModalAdd}>
                                <PlusCircle className="size-4"/> <span className="hidden sm:inline-flex">{t('master_data.biaya_potongan.add_button')}</span>
                            </Button>
                        )}
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                                <DialogTitle>{isEdit ? t('master_data.biaya_potongan.edit_title') : t('master_data.biaya_potongan.create_title')}</DialogTitle>
                            </DialogHeader>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Left Column */}
                                    <div className="space-y-4">
                                        <div>
                                            <Label htmlFor="urutan">{t('master_data.biaya_potongan.form.urutan')} *</Label>
                                            <Input
                                                id="urutan"
                                                type="number"
                                                value={data.urutan}
                                                onChange={(e) => setData('urutan', e.target.value)}
                                                placeholder={t('master_data.biaya_potongan.form.urutan_placeholder')}
                                                required
                                            />
                                            {errors.urutan && <p className="text-red-500 text-sm mt-1">{errors.urutan}</p>}
                                        </div>

                                        <div>
                                            <Label htmlFor="nama">{t('master_data.biaya_potongan.form.nama')} *</Label>
                                            <Input
                                                id="nama"
                                                value={data.nama}
                                                onChange={(e) => setData('nama', e.target.value)}
                                                placeholder={t('master_data.biaya_potongan.form.nama_placeholder')}
                                                required
                                            />
                                            {errors.nama && <p className="text-red-500 text-sm mt-1">{errors.nama}</p>}
                                        </div>

                                        <div>
                                            <Label htmlFor="jenis_transaksi">{t('master_data.biaya_potongan.form.jenis_transaksi')} *</Label>
                                            <Select value={data.jenis_transaksi.toString()} onValueChange={(value) => setData('jenis_transaksi', parseInt(value))}>
                                                <SelectTrigger>
                                                    <SelectValue placeholder={t('master_data.biaya_potongan.form.jenis_transaksi_placeholder')} />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="1">{t('master_data.biaya_potongan.form.jenis_biaya')}</SelectItem>
                                                    <SelectItem value="0">{t('master_data.biaya_potongan.form.jenis_potongan')}</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            {errors.jenis_transaksi && <p className="text-red-500 text-sm mt-1">{errors.jenis_transaksi}</p>}
                                        </div>

                                        <div>
                                            <Label htmlFor="m_rekening_id">{t('master_data.biaya_potongan.form.rekening')}</Label>
                                            <Select value={data.m_rekening_id.toString()} onValueChange={(value) => setData('m_rekening_id', Number(value))}>
                                                <SelectTrigger>
                                                    <SelectValue placeholder={t('master_data.biaya_potongan.form.rekening_placeholder')} />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="0">-- Pilih Rekening --</SelectItem>
                                                    {rekening.map((rek) => (
                                                        <SelectItem key={rek.id} value={rek.id.toString()}>
                                                            {rek.kode} - {rek.nama_rekening}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            {errors.m_rekening_id && <p className="text-red-500 text-sm mt-1">{errors.m_rekening_id}</p>}
                                        </div>

                                        <div>
                                            <Label htmlFor="baris">{t('master_data.biaya_potongan.form.baris')}</Label>
                                            <Input
                                                id="baris"
                                                type="number"
                                                value={data.baris}
                                                onChange={(e) => setData('baris', e.target.value)}
                                                placeholder={t('master_data.biaya_potongan.form.baris_placeholder')}
                                            />
                                            {errors.baris && <p className="text-red-500 text-sm mt-1">{errors.baris}</p>}
                                        </div>

                                        <div>
                                            <Label htmlFor="jumlah_default">{t('master_data.biaya_potongan.form.jumlah_default')}</Label>
                                            <Input
                                                id="jumlah_default"
                                                type="text"
                                                value={formatCurrencyInput(data.jumlah_default)}
                                                onChange={(e) => setData('jumlah_default', e.target.value.replace(/\D/g, ''))}
                                                placeholder={t('master_data.biaya_potongan.form.jumlah_default_placeholder')}
                                            />
                                            {errors.jumlah_default && <p className="text-red-500 text-sm mt-1">{errors.jumlah_default}</p>}
                                        </div>
                                    </div>

                                    {/* Right Column */}
                                    <div className="space-y-4">
                                        <div>
                                            <Label htmlFor="besar_default">{t('master_data.biaya_potongan.form.besar_default')}</Label>
                                            <Input
                                                id="besar_default"
                                                type="text"
                                                value={formatCurrencyInput(data.besar_default)}
                                                onChange={(e) => setData('besar_default', e.target.value.replace(/\D/g, ''))}
                                                placeholder={t('master_data.biaya_potongan.form.besar_default_placeholder')}
                                            />
                                            {errors.besar_default && <p className="text-red-500 text-sm mt-1">{errors.besar_default}</p>}
                                        </div>

                                        <div className="space-y-3">
                                            <Label>{t('master_data.biaya_potongan.form.pengaturan')}</Label>

                                            <div className="flex items-center space-x-2">
                                                <Checkbox
                                                    id="tampilkan_detail"
                                                    checked={data.tampilkan_detail === 1}
                                                    onCheckedChange={(checked) => setData('tampilkan_detail', checked ? 1 : 0)}
                                                />
                                                <Label htmlFor="tampilkan_detail" className="text-sm font-normal">
                                                    {t('master_data.biaya_potongan.form.tampilkan_detail')}
                                                </Label>
                                            </div>

                                            <div className="flex items-center space-x-2">
                                                <Checkbox
                                                    id="denda"
                                                    checked={data.denda === 1}
                                                    onCheckedChange={(checked) => setData('denda', checked ? 1 : 0)}
                                                />
                                                <Label htmlFor="denda" className="text-sm font-normal">
                                                    {t('master_data.biaya_potongan.form.denda')}
                                                </Label>
                                            </div>

                                            <div className="flex items-center space-x-2">
                                                <Checkbox
                                                    id="potong_beasiswa"
                                                    checked={data.potong_beasiswa === 1}
                                                    onCheckedChange={(checked) => setData('potong_beasiswa', checked ? 1 : 0)}
                                                />
                                                <Label htmlFor="potong_beasiswa" className="text-sm font-normal">
                                                    {t('master_data.biaya_potongan.form.potong_beasiswa')}
                                                </Label>
                                            </div>

                                            <div className="flex items-center space-x-2">
                                                <Checkbox
                                                    id="penambahan_bipot"
                                                    checked={data.penambahan_bipot === 1}
                                                    onCheckedChange={(checked) => setData('penambahan_bipot', checked ? 1 : 0)}
                                                />
                                                <Label htmlFor="penambahan_bipot" className="text-sm font-normal">
                                                    {t('master_data.biaya_potongan.form.penambahan_bipot')}
                                                </Label>
                                            </div>

                                            <div className="flex items-center space-x-2">
                                                <Checkbox
                                                    id="status"
                                                    checked={data.status === 1}
                                                    onCheckedChange={(checked) => setData('status', checked ? 1 : 0)}
                                                />
                                                <Label htmlFor="status" className="text-sm font-normal">
                                                    {t('master_data.biaya_potongan.form.status_aktif')}
                                                </Label>
                                            </div>
                                        </div>

                                        <div>
                                            <Label htmlFor="keterangan">{t('master_data.biaya_potongan.form.keterangan')}</Label>
                                            <Textarea
                                                id="keterangan"
                                                value={data.keterangan}
                                                onChange={(e) => setData('keterangan', e.target.value)}
                                                placeholder={t('master_data.biaya_potongan.form.keterangan_placeholder')}
                                                rows={4}
                                            />
                                            {errors.keterangan && <p className="text-red-500 text-sm mt-1">{errors.keterangan}</p>}
                                        </div>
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
                                url={route('master-data.biaya-potongan.biaya.index')}
                                placeholder={t('master_data.biaya_potongan.search_placeholder')}
                            />
                        </div>

                        {/* Layout Grid untuk Tabel Side by Side */}
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                            {/* Bagian Biaya */}
                            <div>
                                <h3 className="text-lg font-semibold mb-4 text-gray-700">{t('master_data.biaya_potongan.table.biaya_section')}</h3>
                                <TableCard>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead className="w-[60px] text-center">{t('master_data.biaya_potongan.table.urutan')}</TableHead>
                                                <TableHead>{t('master_data.biaya_potongan.table.nama')}</TableHead>
                                                <TableHead className="w-[40px] text-center">{t('master_data.biaya_potongan.table.detail')}</TableHead>
                                                <TableHead className="w-[40px] text-center">{t('master_data.biaya_potongan.table.denda')}</TableHead>
                                                <TableHead className="w-[40px] text-center">{t('master_data.biaya_potongan.table.na')}</TableHead>
                                                <TableHead className="w-[70px] text-center">{t('master_data.biaya_potongan.table.aksi')}</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                        {biaya_potongan.data.filter(item => item.jenis_transaksi === 1).length === 0 ? (
                                            <TableEmpty colSpan={6} message={t('master_data.biaya_potongan.table.no_biaya')}/>
                                        ) : (
                                            biaya_potongan.data.filter(item => item.jenis_transaksi === 1).map((biaya) => (
                                                <TableRow key={biaya.id}>
                                                    <TableCell className="text-center">{biaya.urutan}</TableCell>
                                                    <TableCell>
                                                        <div>
                                                            <div className="font-medium">{biaya.nama}</div>
                                                            {biaya.rekening && (
                                                                <div className="text-xs text-gray-500">
                                                                    {biaya.rekening.nomor_rekening} - {biaya.rekening.nama_rekening}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </TableCell>
                                                    <TableCell className="text-center">
                                                        {biaya.tampilkan_detail === 1 ? (
                                                            <div className="bg-green-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mx-auto">✓</div>
                                                        ) : (
                                                            <div className="bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mx-auto">✗</div>
                                                        )}
                                                    </TableCell>
                                                    <TableCell className="text-center">
                                                        {biaya.denda === 1 ? (
                                                            <div className="bg-green-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mx-auto">✓</div>
                                                        ) : (
                                                            <div className="bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mx-auto">✗</div>
                                                        )}
                                                    </TableCell>
                                                    <TableCell className="text-center">
                                                        {biaya.status === 1 ? (
                                                            <div className="bg-green-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mx-auto">✓</div>
                                                        ) : (
                                                            <div className="bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mx-auto">✗</div>
                                                        )}
                                                    </TableCell>
                                                    <TableCell className="text-center">
                                                        {(permissions['master-data.biaya.potongan.update'] ) && (
                                                        <>
                                                            <button className="bg-yellow-400 hover:bg-yellow-500 text-white rounded p-1.5 transition-colors" onClick={() => handleModalEdit(biaya)}>
                                                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                                </svg>
                                                            </button>
                                                        </>
                                                        )}
                                                    </TableCell>
                                                </TableRow>
                                            ))
                                        )}
                                        </TableBody>
                                    </Table>
                                </TableCard>
                            </div>

                            {/* Bagian Potongan */}
                            <div>
                                <h3 className="text-lg font-semibold mb-4 text-gray-700">{t('master_data.biaya_potongan.table.potongan_section')}</h3>
                                <TableCard>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead className="w-[60px] text-center">{t('master_data.biaya_potongan.table.urutan')}</TableHead>
                                                <TableHead>{t('master_data.biaya_potongan.table.nama')}</TableHead>
                                                <TableHead className="w-[40px] text-center">{t('master_data.biaya_potongan.table.detail')}</TableHead>
                                                <TableHead className="w-[40px] text-center">{t('master_data.biaya_potongan.table.denda')}</TableHead>
                                                <TableHead className="w-[40px] text-center">{t('master_data.biaya_potongan.table.na')}</TableHead>
                                                <TableHead className="w-[70px] text-center">{t('master_data.biaya_potongan.table.aksi')}</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                        {biaya_potongan.data.filter(item => item.jenis_transaksi === 0).length === 0 ? (
                                            <TableEmpty colSpan={6} message={t('master_data.biaya_potongan.table.no_potongan')}/>
                                        ) : (
                                            biaya_potongan.data.filter(item => item.jenis_transaksi === 0).map((potongan) => (
                                                <TableRow key={potongan.id}>
                                                    <TableCell className="text-center">{potongan.urutan}</TableCell>
                                                    <TableCell>
                                                        <div>
                                                            <div className="font-medium">{potongan.nama}</div>
                                                            {potongan.rekening && (
                                                                <div className="text-xs text-gray-500">
                                                                    {potongan.rekening.nomor_rekening} - {potongan.rekening.nama_rekening}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </TableCell>
                                                    <TableCell className="text-center">
                                                        {potongan.tampilkan_detail === 1 ? (
                                                            <div className="bg-green-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mx-auto">✓</div>
                                                        ) : (
                                                            <div className="bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mx-auto">✗</div>
                                                        )}
                                                    </TableCell>
                                                    <TableCell className="text-center">
                                                        {potongan.denda === 1 ? (
                                                            <div className="bg-green-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mx-auto">✓</div>
                                                        ) : (
                                                            <div className="bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mx-auto">✗</div>
                                                        )}
                                                    </TableCell>
                                                    <TableCell className="text-center">
                                                        {potongan.status === 1 ? (
                                                            <div className="bg-green-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mx-auto">✓</div>
                                                        ) : (
                                                            <div className="bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mx-auto">✗</div>
                                                        )}
                                                    </TableCell>
                                                    <TableCell className="text-center">
                                                        {(permissions['master-data.biaya.potongan.update'] ) && (
                                                        <>
                                                            <button className="bg-yellow-400 hover:bg-yellow-500 text-white rounded p-1.5 transition-colors" onClick={() => handleModalEdit(potongan)}>
                                                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                                </svg>
                                                            </button>
                                                        </>
                                                        )}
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
                </div>
            </div>
        </>
    );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
