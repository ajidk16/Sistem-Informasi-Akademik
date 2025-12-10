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
import { PageProps } from "@/types";
import { Head, useForm, usePage } from "@inertiajs/react";
import { LoaderCircle, PlusCircle, Save, X } from "lucide-react";
import { ModalDelete } from "@/components/modal-delete";
import { ActionButton } from "@/components/action-button";
import { Header } from "@/components/header";
import { usePermissionsMap } from '@/utils/has-permissions';
import { mapPaginationData } from '@/utils/pagination-map';
import { PaymentGateway, PaymentGatewayLink } from "@/types/master-data/referensi/payment-gateway";
import { useTranslation } from 'react-i18next';
import { Switch } from "@/components/ui/switch";
import PagePagination from '@/components/page-pagination';


interface IndexProps extends PageProps {
    paymentGateway: {
          data: PaymentGateway[];
          links: PaymentGatewayLink[];
          current_page: number,
          per_page: number;
        };
        currentPage: number;
        perPage: number;
}

export default function Index() {
    const { paymentGateway, currentPage, perPage } = usePage<IndexProps>().props;
    const [deleteModal, setDeleteModal] = React.useState(false);
    const [modalOpen, setModalOpen] = React.useState(false);
    const initialForm = {
        id: 0,
        name: "",
        kode: "",
        type: "",
        url: "",
        merchant_id: "",
        server_key: "",
        client_key: "",
        keterangan: "",
        kampus_id: 0,
        isUpdate: false as boolean,
        status: "aktif" as 'aktif' | 'nonaktif',
    };
    const { data, setData, post, processing, errors, reset, transform } = useForm(initialForm);
    const { t } = useTranslation();

    // Permissions
    const permissions = usePermissionsMap([
        'master-data.referensi.payment-gateway.create',
        'master-data.referensi.payment-gateway.update',
        'master-data.referensi.payment-gateway.delete',
    ]);
    // Mapping pagination data
    const paginationData = mapPaginationData(paymentGateway);

    // Tambahkan transform agar _method otomatis


    const handleModalAdd = () => {
        reset();
        setModalOpen(true);
        document.body.style.pointerEvents = '';

    };

    const handleModalUpdate = (gateway: PaymentGateway) => {
        // Sanitize all fields to avoid null/undefined in form values
        setData({
            id: gateway.id ,
            name: gateway.name ,
            kode: gateway.kode ,
            type: gateway.type ,
            url: gateway.url ,
            merchant_id: gateway.merchant_id ,
            server_key: gateway.server_key ,
            client_key: gateway.client_key ,
            keterangan: gateway.keterangan ,
            kampus_id: gateway.kampus_id ,
            status: gateway.status ,
            isUpdate: true,
        });
        setModalOpen(true);
        document.body.style.pointerEvents = '';

    };

    const handleModalDelete = (gateway: PaymentGateway) => {
        // Set the ID of the item to be deleted
        setData((prevData) => ({
            ...prevData,
            id: gateway.id,
        }));
        setDeleteModal(true);
        document.body.style.pointerEvents = '';

    };

    const storeData = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        transform((data) => ({
            ...data,
            _method: data.isUpdate ? 'put' : 'post',
        }));
        const url = data.isUpdate
            ? route('master-data.referensi.payment-gateway.update', data.id)
            : route('master-data.referensi.payment-gateway.store');
            console.log(url);
        post(url, {
            onSuccess: () => {
                showSwal({
                    title: "Success!",
                    text: `Data berhasil di${data.isUpdate ? 'update' : 'simpan'}!`,
                    icon: "success",
                    showConfirmButton: false,
                    timer: 1500,
                });
                reset();
                setModalOpen(false);
            },
        });
    }

    return (
        <>
            <Head title={t('sidebar.master_data.referensi.payment_gateway.title')} />
            <div className="w-full">
                <Header title={t('sidebar.master_data.referensi.payment_gateway.title')} subtitle={t('sidebar.master_data.referensi.payment_gateway.subtitle')}>

                    <Dialog
                        key={modalOpen ? 'open' : 'closed'}
                        open={modalOpen}
                        onOpenChange={setModalOpen}
                    >
                        {permissions['master-data.referensi.payment-gateway.create'] &&
                            <DialogTrigger className="px-4 py-2 flex items-center gap-2 rounded-lg text-sm font-semibold text-gray-700 border hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-900 focus:outline-none" onClick={handleModalAdd}>
                                <PlusCircle className="size-4" /> <span className="hidden sm:inline-flex">{t('sidebar.master_data.referensi.payment_gateway.title')}</span>
                            </DialogTrigger>
                        }
                        <DialogContent className="p-0 overflow-y-auto max-h-[80vh]">
                            <DialogHeader className="p-4 border-b">
                                <DialogTitle>{data.isUpdate ? t('form.edit') : t('form.add')} {t('sidebar.master_data.referensi.payment_gateway.title')}</DialogTitle>
                                <DialogDescription className="text-sm">
                                    {t('sidebar.master_data.referensi.payment_gateway.form_desc', { action: data.isUpdate ? t('action.edit') : t('action.add') })}
                                </DialogDescription>
                            </DialogHeader>
                            <form onSubmit={storeData}>
                                <div className="p-4">
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>{t('form.kode')}</Label>
                                        <Input type="text" name="kode" value={data.kode ?? ""} onChange={(e) => setData('kode', e.target.value)} placeholder={t('form.kode')} />
                                        <p className="text-red-500 text-xs">{errors.kode}</p>
                                    </div>
                                    <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-2">
                                        <div className="flex flex-col gap-2">
                                            <Label>{t('form.nama')}</Label>
                                            <Input type="text" name="name" value={data.name ?? ""} onChange={(e) => setData('name', e.target.value)} placeholder={t('form.nama')} />
                                            <p className="text-red-500 text-xs">{errors.name}</p>
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <Label>{t('form.type')}</Label>
                                            <Input type="text" name="type" value={data.type ?? ""} onChange={(e) => setData('type', e.target.value)} placeholder={t('form.type')} />
                                            <p className="text-red-500 text-xs">{errors.type}</p>
                                        </div>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>{t('form.url')}</Label>
                                        <Input type="text" name="url" value={data.url ?? ""} onChange={(e) => setData('url', e.target.value)} placeholder={t('form.url')} />
                                        <p className="text-red-500 text-xs">{errors.url}</p>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>{t('form.merchant_id')}</Label>
                                        <Input type="text" name="merchant_id" value={data.merchant_id ?? ""} onChange={(e) => setData('merchant_id', e.target.value)} placeholder={t('form.merchant_id')} />
                                        <p className="text-red-500 text-xs">{errors.merchant_id}</p>
                                    </div>
                                    <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-2">
                                        <div className="flex flex-col gap-2">
                                            <Label>{t('form.server_key')}</Label>
                                            <Input type="text" name="server_key" value={data.server_key ?? ""} onChange={(e) => setData('server_key', e.target.value)} placeholder={t('form.server_key')} />
                                            <p className="text-red-500 text-xs">{errors.server_key}</p>
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <Label>{t('form.client_key')}</Label>
                                            <Input type="text" name="client_key" value={data.client_key ?? ""} onChange={(e) => setData('client_key', e.target.value)} placeholder={t('form.client_key')} />
                                            <p className="text-red-500 text-xs">{errors.client_key}</p>
                                        </div>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>{t('form.keterangan')}</Label>
                                        <Input type="text" name="keterangan" value={data.keterangan ?? ""} onChange={(e) => setData('keterangan', e.target.value)} placeholder={t('form.keterangan')} />
                                        <p className="text-red-500 text-xs">{errors.keterangan}</p>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>{t('form.kampus_id')}</Label>
                                        <Input type="number" name="kampus_id" value={data.kampus_id ?? 0} onChange={(e) => setData('kampus_id', Number(e.target.value))} placeholder={t('form.kampus_id')} />
                                        <p className="text-red-500 text-xs">{errors.kampus_id}</p>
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
                                        <Button variant="outline" type="button" onClick={() => { reset(); setModalOpen(false); }}>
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
                            url={route('master-data.referensi.payment-gateway.index')}
                            placeholder={t('sidebar.master_data.referensi.payment_gateway.filter_placeholder')}
                        />
                    </div>
                    <TableCard>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                <TableHead className="w-[10px] text-center">{t('table.no')}</TableHead>
                                <TableHead>{t('form.kode')}</TableHead>
                                <TableHead>{t('form.nama')}</TableHead>
                                <TableHead>{t('form.type')}</TableHead>
                                <TableHead>{t('form.url')}</TableHead>
                                <TableHead>{t('form.merchant_id')}</TableHead>
                                <TableHead>{t('form.status')}</TableHead>
                                <TableHead className="w-[10px] text-center">{t('table.action')}</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {paymentGateway.data.length === 0 ? (
                                    <TableEmpty colSpan={8} message={t('sidebar.master_data.referensi.payment_gateway.title')}/>
                                ) : (
                                    paymentGateway.data.map((gateway, index) => (
                                        <TableRow key={gateway.id}>
                                            <TableCell className="text-center">{++index + (paymentGateway.current_page - 1) * paymentGateway.per_page}</TableCell>
                                            <TableCell>{gateway.kode}</TableCell>
                                            <TableCell>{gateway.name}</TableCell>
                                            <TableCell>{gateway.type}</TableCell>
                                            <TableCell>{gateway.url}</TableCell>
                                            <TableCell>{gateway.merchant_id}</TableCell>
                                            <TableCell>
                                                <span className={`px-2 py-1 rounded-full text-xs ${gateway.status === 'aktif' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                    {t(`status.${gateway.status}`)}
                                                </span>
                                            </TableCell>
                                            <TableCell className="flex items-center justify-center gap-2">
                                            {(permissions['master-data.referensi.payment-gateway.update'] || permissions['master-data.referensi.payment-gateway.delete']) && (
                                                <ActionButton
                                                    permissionPrefix="master-data.referensi.payment-gateway"
                                                    isModal={true}
                                                    actionEdit={() => handleModalUpdate(gateway)}
                                                    actionDelete={() => handleModalDelete(gateway)}
                                                />
                                            )}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableCard>
                    <ModalDelete open={deleteModal} onOpenChange={setDeleteModal} url={route('master-data.referensi.payment-gateway.destroy', data.id)}/>

                    <PagePagination data={paginationData}/>
                </div>
            </div>
        </>
    );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
