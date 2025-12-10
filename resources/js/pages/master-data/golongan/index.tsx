import React from "react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Table,
    TableBody,
    TableCard,
    TableCell,
    TableEmpty,
    TableFilter,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { showSwal } from "@/utils/swal";
import AppLayout from "@/layouts/app-layout";
import { PageProps } from "@/types/index";
import { Head, useForm, usePage } from "@inertiajs/react";
import { LoaderCircle, PlusCircle, Save, X } from "lucide-react";
import { ModalDelete } from "@/components/modal-delete";
import { ActionButton } from "@/components/action-button";
import { Header } from "@/components/header";
import { usePermissionsMap } from '@/utils/has-permissions';
import { mapPaginationData } from '@/utils/pagination-map';
import PagePagination from "@/components/page-pagination";
import { Switch } from "@/components/ui/switch";
import { Golongan, GolonganLink } from "@/types/master-data/golongan";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Prodi } from '@/types/master-data/prodi';
import { useTranslation } from 'react-i18next';
import { formatRupiah, formatCurrencyInput, formatNumberInput } from '@/utils';

interface IndexProps extends PageProps {
    golongan: {
          data: Golongan[];
          links: GolonganLink[];
          current_page: number,
          per_page: number;
        };
    allProdi: Prodi[];
    currentPage: number;
    perPage: number;
}

export default function Index() {
    const { golongan, allProdi, currentPage, perPage } = usePage<IndexProps>().props;
    const { t } = useTranslation();
    const [deleteModal, setDeleteModal] = React.useState(false);

    const { data, setData, post, processing, errors, reset, transform } = useForm({
        id: 0,
        kode: '',
        kategori: '',
        pangkat: '',
        nama: '',
        tunjangan_fungsional: '0',
        tunjangan_sks: '0',
        tunjangan_transport: '0',
        tunjangan_tetap: '0',
        prodi_id: '',
        status: 'aktif',
        open: false as boolean,
        isUpdate: false as boolean
    });

     const permissions = usePermissionsMap([
            'master-data.golongan.create',
            'master-data.golongan.update',
            'master-data.golongan.delete',
        ]);
    // Mapping pagination data
    const paginationData = mapPaginationData(golongan);

    const handleModalUpdate = (gol: Golongan) => {
        setData({
            id: gol.id,
            kode: gol.kode || '',
            kategori: gol.kategori || '',
            pangkat: gol.pangkat || '',
            nama: gol.nama || '',
            tunjangan_fungsional: gol.tunjangan_fungsional?.toString() || '',
            tunjangan_sks: gol.tunjangan_sks?.toString() || '',
            tunjangan_transport: gol.tunjangan_transport?.toString() || '',
            tunjangan_tetap: gol.tunjangan_tetap?.toString() || '',
            prodi_id: gol.prodi_id?.toString() || '',
            status: gol.status || 'aktif',
            open: true,
            isUpdate: true
        });
        document.body.style.pointerEvents = '';

    };

    const handleModalDelete = (gol: Golongan) => {
        setDeleteModal(true);
        setData(prevData => ({
            ...prevData,
            id: gol.id,
        }));
        document.body.style.pointerEvents = '';
    };

    const handleModalAdd = () => {
        setData({
            id: 0,
            kode: '',
            kategori: '',
            pangkat: '',
            nama: '',
            tunjangan_fungsional: '0',
            tunjangan_sks: '0',
            tunjangan_transport: '0',
            tunjangan_tetap: '0',
            prodi_id: '',
            status: 'aktif',
            open: true,
            isUpdate: false
        });
    };

    const storeData = async(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        transform((data) => ({
            ...data,
            _method: data.isUpdate ? 'put' : 'post',
        }));

        const url = data.isUpdate
            ? route('master-data.golongan.update', data.id)
            : route('master-data.golongan.store');

        post(url, {
            onSuccess: () => {
                showSwal({
                    title: t('form.success'),
                    text: t(`form.data_berhasil_${data.isUpdate ? 'diperbarui' : 'dibuat'}`),
                    icon: "success",
                    showConfirmButton: false,
                    timer: 1500,
                });
                reset();
                setData('open', false);
            },
        });
    }

    return (
            <>
            <Head title={t('sidebar.master_data.golongan_page.title')}/>
            <div className="w-full">
                <Header title={t('sidebar.master_data.golongan_page.title')} subtitle={t('sidebar.master_data.golongan_page.subtitle')}>
                    <Dialog
                        key={data.open ? 'open' : 'closed'}
                        open={data.open}
                        onOpenChange={(open) => {
                            // Hanya close jika open === false (user klik tombol close atau cancel)
                            if (!open) setData('open', false);
                        }}
                        modal={true} // pastikan modal mode
                    >
                        {permissions['master-data.golongan.create'] &&
                            <DialogTrigger className="px-4 py-2 flex items-center gap-2 rounded-lg text-sm font-semibold text-gray-700 border hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-900 focus:outline-none" onClick={handleModalAdd}>
                                <PlusCircle className="size-4" /> <span className="hidden sm:inline-flex">{t('sidebar.master_data.golongan_page.title')}</span>
                            </DialogTrigger>
                         }
                        <DialogContent className="p-0 max-w-2xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader className="p-4 border-b">
                                <DialogTitle>{data.isUpdate ? t('form.edit') : t('form.add')} {t('sidebar.master_data.golongan_page.title')}</DialogTitle>
                                <DialogDescription className="text-sm">
                                    {t('sidebar.master_data.golongan_page.form_desc', { action: data.isUpdate ? t('action.edit') : t('action.add') })}
                                </DialogDescription>
                            </DialogHeader>
                            <form onSubmit={storeData}>
                                <div className="p-4">
                                    <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="flex flex-col gap-2">
                                            <Label>{t('form.kode')}</Label>
                                            <Input type="text" name="kode" value={data.kode} onChange={e => setData('kode', e.target.value)} placeholder={t('form.kode')} />
                                            <p className="text-red-500 text-xs">{errors.kode}</p>
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <Label>{t('form.kategori')}</Label>
                                            <Input type="text" name="kategori" value={data.kategori} onChange={e => setData('kategori', e.target.value)} placeholder={t('form.kategori')} />
                                            <p className="text-red-500 text-xs">{errors.kategori}</p>
                                        </div>
                                    </div>
                                    <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="flex flex-col gap-2">
                                            <Label>{t('form.pangkat')}</Label>
                                            <Input type="text" name="pangkat" value={data.pangkat} onChange={e => setData('pangkat', e.target.value)} placeholder={t('form.masukkan_pangkat')} />
                                            <p className="text-red-500 text-xs">{errors.pangkat}</p>
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <Label>{t('form.nama')}</Label>
                                            <Input type="text" name="nama" value={data.nama} onChange={e => setData('nama', e.target.value)} placeholder={t('form.masukkan_nama_golongan')} />
                                            <p className="text-red-500 text-xs">{errors.nama}</p>
                                        </div>
                                    </div>
                                    <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="flex flex-col gap-2">
                                            <Label>{t('form.tunjangan_fungsional')}</Label>
                                            <Input
                                                type="text"
                                                name="tunjangan_fungsional"
                                                value={formatCurrencyInput(data.tunjangan_fungsional)}
                                                onChange={e => setData('tunjangan_fungsional', formatNumberInput(e.target.value))}
                                                placeholder={t('form.tunjangan_fungsional')}
                                            />
                                            <p className="text-red-500 text-xs">{errors.tunjangan_fungsional}</p>
                                            <Label className="mt-2">{t('form.tunjangan_sks')}</Label>
                                            <Input
                                                type="text"
                                                name="tunjangan_sks"
                                                value={formatCurrencyInput(data.tunjangan_sks)}
                                                onChange={e => setData('tunjangan_sks', formatNumberInput(e.target.value))}
                                                placeholder={t('form.tunjangan_sks')}
                                            />
                                            <p className="text-red-500 text-xs">{errors.tunjangan_sks}</p>
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <Label>{t('form.tunjangan_transport')}</Label>
                                            <Input
                                                type="text"
                                                name="tunjangan_transport"
                                                value={formatCurrencyInput(data.tunjangan_transport)}
                                                onChange={e => setData('tunjangan_transport', formatNumberInput(e.target.value))}
                                                placeholder={t('form.tunjangan_transport')}
                                            />
                                            <p className="text-red-500 text-xs">{errors.tunjangan_transport}</p>
                                            <Label className="mt-2">{t('form.tunjangan_tetap')}</Label>
                                            <Input
                                                type="text"
                                                name="tunjangan_tetap"
                                                value={formatCurrencyInput(data.tunjangan_tetap)}
                                                onChange={e => setData('tunjangan_tetap', formatNumberInput(e.target.value))}
                                                placeholder={t('form.tunjangan_tetap')}
                                            />
                                            <p className="text-red-500 text-xs">{errors.tunjangan_tetap}</p>
                                        </div>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>{t('form.prodi')}</Label>
                                        <Select value={data.prodi_id} onValueChange={value => setData('prodi_id', value)}>
                                            <SelectTrigger>
                                                <SelectValue placeholder={t('form.pilih_prodi_select')} />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {allProdi.map((prodi) => (
                                                    <SelectItem key={prodi.id} value={prodi.id.toString()}>
                                                        {prodi.kode_prodi} - {prodi.nama_prodi}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <p className="text-red-500 text-xs">{errors.prodi_id}</p>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>{t('form.status')}</Label>
                                        <Switch
                                            checked={data.status === 'aktif'}
                                            onCheckedChange={checked => setData('status', checked ? 'aktif' : 'nonaktif')}
                                        />
                                        <p className="text-red-500 text-xs">{errors.status}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button variant="outline" type="button" onClick={() => { reset(); setData('open', false); }}>
                                            <X /> {t('form.cancel')}
                                        </Button>
                                        <Button variant="default" type="submit" disabled={processing}>
                                            {processing ? <LoaderCircle className="animate-spin" /> : <Save />} {t('form.save')}
                                        </Button>
                                    </div>
                                </div>
                            </form>
                        </DialogContent>
                    </Dialog>
                </Header>
                <div className="p-6">
                    <div className="mb-5">
                        <TableFilter
                            withFilterPage
                            currentPage={currentPage}
                            perPage={perPage}
                            url={route('master-data.golongan.index')}
                            placeholder={t('form.cari_data_golongan')}
                        />
                    </div>
                    <TableCard>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                <TableHead className="w-[10px] text-center">{t('table.no')}</TableHead>
                                <TableHead>{t('form.gol')}</TableHead>
                                <TableHead>{t('form.kat')}</TableHead>
                                <TableHead>{t('form.pangkat')}</TableHead>
                                <TableHead>{t('form.nama')}</TableHead>
                                <TableHead>{t('form.funsional')}</TableHead>
                                <TableHead>{t('form.per_sks')}</TableHead>
                                <TableHead>{t('form.transport')}</TableHead>
                                <TableHead>{t('form.tetap')}</TableHead>
                                <TableHead>{t('form.status')}</TableHead>
                                <TableHead className="w-[10px] text-center">{t('table.action')}</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {golongan.data.length === 0 ? (
                                    <TableEmpty colSpan={11} message={t('sidebar.master_data.golongan_page.title')}/>
                                ) : (
                                    golongan.data.map((gol, index) => (
                                        <TableRow key={gol.id}>
                                            <TableCell className="text-center">{++index + (golongan.current_page - 1) * golongan.per_page}</TableCell>
                                            <TableCell>{gol.kode}</TableCell>
                                            <TableCell>{gol.kategori}</TableCell>
                                            <TableCell>{gol.pangkat}</TableCell>
                                            <TableCell>{gol.nama}</TableCell>
                                            <TableCell>{formatRupiah(gol.tunjangan_fungsional || 0)}</TableCell>
                                            <TableCell>{formatRupiah(gol.tunjangan_sks || 0)}</TableCell>
                                            <TableCell>{formatRupiah(gol.tunjangan_transport || 0)}</TableCell>
                                            <TableCell>{formatRupiah(gol.tunjangan_tetap || 0)}</TableCell>
                                            <TableCell>
                                                <span className={`px-2 py-1 rounded-full text-xs ${gol.status === 'aktif' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                    {t(`status.${gol.status}`)}
                                                </span>
                                            </TableCell>
                                            <TableCell className="flex items-center justify-center gap-2">
                                            {(permissions['master-data.golongan.update'] || permissions['master-data.golongan.delete']) && (
                                                <ActionButton
                                                    permissionPrefix="master-data.golongan"
                                                    isModal={true}
                                                    actionEdit={() => handleModalUpdate(gol)}
                                                    actionDelete={() => handleModalDelete(gol)}
                                                />
                                            )}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableCard>
                    <ModalDelete open={deleteModal} onOpenChange={setDeleteModal} url={route('master-data.golongan.destroy', data.id)}/>
                    <PagePagination data={paginationData}/>
                </div>
            </div>
        </>
    );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
