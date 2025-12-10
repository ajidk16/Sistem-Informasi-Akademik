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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Prodi } from '@/types/master-data/prodi';
import { useTranslation } from 'react-i18next';
import { formatRupiah, formatCurrencyInput, formatNumberInput } from '@/utils';
import { Saat, SaatLink } from "@/types/master-data/referensi/saat";

interface IndexProps extends PageProps {
    saat: {
          data: Saat[];
          links: SaatLink[];
          current_page: number,
          per_page: number;
        };
    currentPage: number;
    perPage: number;
}

export default function Index() {
    const { saat, currentPage, perPage } = usePage<IndexProps>().props;
    const { t } = useTranslation();
    const [deleteModal, setDeleteModal] = React.useState(false);

    const { data, setData, post, processing, errors, reset, transform } = useForm({
        id: 0,
        nama: '' as string,
        open: false as boolean,
        isUpdate: false as boolean
    });

     const permissions = usePermissionsMap([
            'master-data.referensi.saat.create',
            'master-data.referensi.saat.update',
            'master-data.referensi.saat.delete',
        ]);
    // Mapping pagination data
    const paginationData = mapPaginationData(saat);

    const handleModalUpdate = (item: Saat) => {
        setData({
            id: item.id,
            nama: item.nama,
            open: true,
            isUpdate: true
        });
        document.body.style.pointerEvents = '';

    };

    const handleModalDelete = (item: Saat) => {
        setDeleteModal(true);
        setData(prevData => ({
            ...prevData,
            id: item.id,
        }));
        document.body.style.pointerEvents = '';
    };

    const handleModalAdd = () => {
        setData({
            id: 0,
            nama: '',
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
            ? route('master-data.referensi.saat.update', data.id)
            : route('master-data.referensi.saat.store');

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
            <Head title={t('sidebar.master_data.saat_page.title')}/>
            <div className="w-full">
                <Header title={t('sidebar.master_data.saat_page.title',"Saat")} subtitle={"halaman ini digunakan untuk data saat"}>
                    <Dialog
                        key={data.open ? 'open' : 'closed'}
                        open={data.open}
                        onOpenChange={(open) => {
                            // Hanya close jika open === false (user klik tombol close atau cancel)
                            if (!open) setData('open', false);
                        }}
                        modal={true} // pastikan modal mode
                    >
                        {permissions['master-data.referensi.saat.create'] &&
                            <DialogTrigger className="px-4 py-2 flex items-center gap-2 rounded-lg text-sm font-semibold text-gray-700 border hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-900 focus:outline-none" onClick={handleModalAdd}>
                                <PlusCircle className="size-4" /> <span className="hidden sm:inline-flex">{t('sidebar.master_data.saat.title','Saat')}</span>
                            </DialogTrigger>
                         }
                        <DialogContent className="p-0 max-w-2xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader className="p-4 border-b">
                                <DialogTitle>{data.isUpdate ? t('form.edit') : t('form.add')} {'Saat'}</DialogTitle>

                            </DialogHeader>
                            <form onSubmit={storeData}>
                                <div className="p-4">

                                    <div className="mb-4 grid grid-cols-1 md:grid-cols-1 gap-4">

                                        <div className="flex flex-col gap-2">
                                            <Label>{t('form.nama')}</Label>
                                            <Input type="text" name="nama" value={data.nama} onChange={e => setData('nama', e.target.value)} placeholder={"saat"} />
                                            <p className="text-red-500 text-xs">{errors.nama}</p>
                                        </div>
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
                            url={route('master-data.referensi.saat.index')}
                            placeholder="Cari Saat"
                        />
                    </div>
                    <TableCard>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                <TableHead className="w-[10px] text-center">{t('table.no')}</TableHead>

                                <TableHead>{t('form.nama',"Nama")}</TableHead>

                                <TableHead className="w-[10px] text-center">{t('table.action')}</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {saat.data.length === 0 ? (
                                    <TableEmpty colSpan={11} message={'Saat'}/>
                                ) : (
                                    saat.data.map((item, index) => (
                                        <TableRow key={item.id}>
                                            <TableCell className="text-center">{++index + (saat.current_page - 1) * saat.per_page}</TableCell>

                                            <TableCell>{item.nama}</TableCell>


                                            <TableCell className="flex items-center justify-center gap-2">
                                            {(permissions['master-data.referensi.saat.update'] || permissions['master-data.referensi.saat.delete']) && (
                                                <ActionButton
                                                    permissionPrefix="master-data.referensi.saat"
                                                    isModal={true}
                                                    actionEdit={() => handleModalUpdate(item)}
                                                    actionDelete={() => handleModalDelete(item)}
                                                />
                                            )}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableCard>
                    <PagePagination data={paginationData}/>
                </div>
            </div>
        </>
    );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
