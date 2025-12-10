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
import { Head, useForm, usePage,Link } from "@inertiajs/react";
import { LoaderCircle, PlusCircle, Save, X } from "lucide-react";
import { ModalDelete } from "@/components/modal-delete";
import { ActionButton } from "@/components/action-button";
import { Header } from "@/components/header";
import { usePermissionsMap } from '@/utils/has-permissions';
import { mapPaginationData } from '@/utils/pagination-map';

import PagePagination from "@/components/page-pagination";
import { Switch } from "@/components/ui/switch";
import { Kampus,KampusLink } from "@/types/master-data/kampus";
import { Textarea } from '@/components/ui/textarea';
import { useTranslation } from 'react-i18next';

interface IndexProps extends PageProps {
    kampus: {
          data: Kampus[];
          links: KampusLink[];
          current_page: number,
          per_page: number;
        };
        currentPage: number;
        perPage: number;
}

export default function Index() {
    const { kampus, currentPage,perPage } = usePage<IndexProps>().props;
    const { t } = useTranslation();
    const [deleteModal, setDeleteModal] = React.useState(false);

    const { data, setData, post, processing, errors, reset, transform } = useForm({
        id: 0,
        kode: "",
        nama: "",
        alamat: "",
        kota: "",
        phone: "",
        fax: "",
        email: "",
        website: "",
        status: "aktif",
        open: false as boolean,
        isUpdate: false as boolean
    });

    const permissions = usePermissionsMap([
                    'master-data.kampus.create',
                    'master-data.kampus.update',
                    'master-data.kampus.delete',
                ]);
    const paginationData = mapPaginationData(kampus);

    const storeData = async(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        transform((data) => ({
            ...data,
            _method: data.isUpdate ? 'put' : 'post',
        }));

        const url = data.isUpdate
            ? route('master-data.kampus.update', data.id)
            : route('master-data.kampus.store');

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

    const handleModalUpdate = (kamp: Kampus) => {
        setData({
            id: kamp.id,
            kode: kamp.kode,
            nama: kamp.nama,
            alamat: kamp.alamat,
            kota: kamp.kota,
            phone: kamp.phone,
            fax: kamp.fax,
            email: kamp.email,
            website:kamp.website,
            status: kamp.status ,
            open: true,
            isUpdate: true
        });
        document.body.style.pointerEvents = '';

    };

    const handleModalDelete = (kamp: Kampus) => {
        setDeleteModal(true);
        setData(prevData => ({
            ...prevData,
            id: kamp.id,
        }));
        document.body.style.pointerEvents = '';
    };

    const handleModalAdd = () => {
        setData({
            id: 0,
            kode: "",
            nama: "",
            alamat: "",
            kota: "",
            phone: "",
            fax: "",
            email: "",
            website: "",
            status: "aktif",
            open: true,
            isUpdate: false
        });
    };

    return (
            <>
            <Head title={t('kampus.title')}/>
            <div className="w-full">
                <Header title={t('kampus.title')} subtitle={t('kampus.subtitle')}>
                    <Dialog
                        key={data.open ? 'open' : 'closed'}
                        open={data.open}
                        onOpenChange={(open) => setData('open', open)}
                    >
                        {permissions['master-data.kampus.create'] &&
                            <DialogTrigger className="px-4 py-2 flex items-center gap-2 rounded-lg text-sm font-semibold text-gray-700 border hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-900 focus:outline-none" onClick={handleModalAdd}>
                                <PlusCircle className="size-4" /> <span className="hidden sm:inline-flex">{t('kampus.add_kampus')}</span>
                            </DialogTrigger>
                      }
                        <DialogContent className="p-0 max-h-[85vh] overflow-y-auto">
                            <DialogHeader className="p-4 border-b">
                                <DialogTitle>{data.isUpdate ? t('form.edit') : t('form.add')} {t('kampus.title')}</DialogTitle>
                                <DialogDescription className="text-sm">
                                    {t('form.form_desc')} {data.isUpdate ? t('kampus.form_desc_edit') : t('kampus.form_desc_add')}
                                </DialogDescription>
                            </DialogHeader>
                            <form onSubmit={storeData}>
                                <div className="p-4">
                                     <div className="mb-4 flex flex-col gap-2">
                                        <Label>{t('form.kode')}</Label>
                                        <Input type="text" name="kode" value={data.kode} onChange={(e) => setData('kode', e.target.value)} placeholder={t('kampus.masukkan_kode')}/>
                                        <p className="text-red-500 text-xs">{errors.kode}</p>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>{t('form.nama')}</Label>
                                        <Input type="text" name="nama" value={data.nama} onChange={(e) => setData('nama', e.target.value)} placeholder={t('kampus.masukkan_nama_kampus')}/>
                                        <p className="text-red-500 text-xs">{errors.nama}</p>
                                    </div>
                                     <div className="mb-4 flex flex-col gap-2">
                                        <Label>{t('form.alamat')}</Label>
                                        <Textarea value={data.alamat} onChange={(e) => setData('alamat', e.target.value)} placeholder={t('kampus.masukkan_alamat')}/>
                                        <p className="text-red-500 text-xs">{errors.alamat}</p>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>{t('kampus.kota')}</Label>
                                        <Input type="text" name="kota" value={data.kota} onChange={(e) => setData('kota', e.target.value)} placeholder={t('kampus.masukkan_kota_kampus')}/>
                                        <p className="text-red-500 text-xs">{errors.kota}</p>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>{t('kampus.phone')}</Label>
                                        <Input type="text" name="phone" value={data.phone} onChange={(e) => setData('phone', e.target.value)} placeholder={t('kampus.masukkan_phone_kampus')}/>
                                        <p className="text-red-500 text-xs">{errors.phone}</p>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>{t('kampus.fax')}</Label>
                                        <Input type="text" name="fax" value={data.fax} onChange={(e) => setData('fax', e.target.value)} placeholder={t('kampus.masukkan_fax_kampus')}/>
                                        <p className="text-red-500 text-xs">{errors.fax}</p>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>{t('form.email')}</Label>
                                        <Input type="text" name="email" value={data.email} onChange={(e) => setData('email', e.target.value)} placeholder={t('kampus.masukkan_email_kampus')}/>
                                        <p className="text-red-500 text-xs">{errors.email}</p>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>{t('kampus.website')}</Label>
                                        <Input type="text" name="website" value={data.website} onChange={(e) => setData('website', e.target.value)} placeholder={t('kampus.masukkan_website_kampus')}/>
                                        <p className="text-red-500 text-xs">{errors.website}</p>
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
                                            <X/> {t('form.cancel')}
                                        </Button>
                                        <Button variant="default" type="submit" disabled={processing}>
                                            {processing ? <LoaderCircle className="animate-spin" /> : <Save /> } {t('form.save')}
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
                            url={route('master-data.kampus.index')}
                            placeholder={t('kampus.cari_data_kampus')}
                        />
                    </div>
                    <TableCard>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                <TableHead className="w-[10px] text-center">{t('table.no')}</TableHead>
                                <TableHead>{t('form.kode')}</TableHead>
                                <TableHead>{t('form.nama')}</TableHead>
                                <TableHead>{t('form.status')}</TableHead>
                                <TableHead className="w-[10px] text-center">{t('table.action')}</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {kampus.data.length === 0 ? (
                                    <TableEmpty colSpan={5} message={t('kampus.data_kampus')}/>
                                ) : (
                                    kampus.data.map((kamp, index) => (
                                        <TableRow key={kamp.id}>
                                            <TableCell className="text-center">{++index + (kampus.current_page - 1) * kampus.per_page}</TableCell>
                                            <TableCell>
                                                {/* <Button asChild variant='outline'> */}
                                                    <Link href={route('master-data.ruang.index', { kampus_id: kamp.id })} className="text-blue-600 hover:underline">
                                                    {kamp.kode}

                                                    </Link>
                                                {/* </Button> */}
                                                </TableCell>
                                            <TableCell>{kamp.nama}</TableCell>
                                            <TableCell>
                                                <span className={`px-2 py-1 rounded-full text-xs ${kamp.status === 'aktif' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                    {t(`status.${kamp.status}`)}
                                                </span>
                                            </TableCell>
                                            <TableCell className="flex items-center justify-center gap-2">
                                            {(permissions['master-data.kampus.update'] || permissions['master-data.kampus.delete']) && (
                                                <ActionButton
                                                    permissionPrefix="master-data.kampus"
                                                    isModal={true}
                                                    actionEdit={() => handleModalUpdate(kamp)}
                                                    actionDelete={() => handleModalDelete(kamp)}
                                                />
                                            )}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableCard>
                    <ModalDelete open={deleteModal} onOpenChange={setDeleteModal} url={route('master-data.kampus.destroy', data.id)}/>
                    <PagePagination data={paginationData}/>
                </div>
            </div>
        </>
    );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
