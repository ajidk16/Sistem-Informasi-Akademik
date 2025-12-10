import React from "react";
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
import { Button } from "@/components/ui/button";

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
import AppLayout  from "@/layouts/app-layout";
import { PageProps } from "@/types/index";
import { Head, useForm, usePage} from "@inertiajs/react";
import { LoaderCircle, PlusCircle, Save, X } from "lucide-react";
import { ModalDelete } from "@/components/modal-delete";
import { ActionButton } from "@/components/action-button";
import { Header } from "@/components/header";
import { IpAddress, IpAddressLink } from "@/types/master-data/ip-address";
import { usePermissionsMap } from '@/utils/has-permissions';
import { mapPaginationData } from '@/utils/pagination-map';
import PagePagination from "@/components/page-pagination";
import { Switch } from "@/components/ui/switch"
import { Textarea } from '@/components/ui/textarea'
interface IndexProps extends PageProps {
    ip_address: {
      data: IpAddress[];
      links: IpAddressLink[];
      current_page: number,
      per_page: number;
    };
    currentPage: number;
    perPage: number;
}

export default function Index() {
    const { ipAddresses, currentPage, perPage } = usePage<IndexProps>().props;
    // Tambahkan fallback agar tidak error jika ip_address undefined
    // Perbaiki agar safeIpAddress tidak unknown dan aman jika ipAddresses undefined/null
    const safeIpAddress = (ipAddresses ?? {
        data: [],
        links: [],
        current_page: 1,
        per_page: 10,
    }) as {
        data: IpAddress[];
        links: IpAddressLink[];
        current_page: number;
        per_page: number;
    };
    const [deleteModal, setDeleteModal] = React.useState(false);
    const { data, setData, post, processing, errors, reset, transform } = useForm({
        id: 0,
        kode: '',
        ipAddress: '', // camelCase untuk state
        keterangan: '',
        status: 'aktif', // default status
        open: false as boolean,
        isUpdate: false as boolean
    });

    // Fix: force remove pointer-events style on body when modal is closed
    React.useEffect(() => {
      if (!data.open) {
        document.body.style.pointerEvents = '';
      }
    }, [data.open])

    transform((data) => ({
        ...data,
        _method: data.isUpdate ? 'put' : 'post',
    }))
     // Permissions
    const permissions = usePermissionsMap([
        'master-data.ip-address.create',
        'master-data.ip-address.update',
        'master-data.ip-address.delete',
    ]);
    // Mapping pagination data
    const paginationData = mapPaginationData(ipAddresses);

    const handleModalUpdate = (ip: IpAddress) => {
        setData({
            id: ip.id,
            kode: ip.kode,
            ipAddress: ip.ip_address, // mapping dari backend ke camelCase
            keterangan: ip.keterangan,
            status: ip.status,
            open: true,
            isUpdate: true
        });
    };

    const handleModalDelete = (ip_address: IpAddress) => {

        setDeleteModal(true);
        setData(prevData => ({
            ...prevData,
            id: ip_address.id,
        }));
         document.body.style.pointerEvents = '';
    };

    const handleModalAdd = () => {
        setData({
            id: 0,
            kode: '',
            ipAddress: '',
            keterangan: '',
            status: 'aktif',
            open: true,
            isUpdate: false
        });
    };

    const storeData = async(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if(data.isUpdate)
            post(route('master-data.ip-address.update', data.id), {
                onSuccess: () => {
                    showSwal({
                        title: "Success!",
                        text: "Data Updated successfully!",
                        icon: "success",
                        showConfirmButton: false,
                        timer: 1500,
                    });
                    reset();
                },
            });
        else
            post(route('master-data.ip-address.store'), {
                onSuccess: () => {
                    showSwal({
                        title: "Success!",
                        text: "Data created successfully!",
                        icon: "success",
                        showConfirmButton: false,
                        timer: 1500,
                    });
                    reset();
                },
            });
    }

    return (
        <>
            <Head title="Ip Address"/>
            <div className="w-full">
                <Header title="Ip Address" subtitle="Halaman ini digunakan untuk mengelola data Ip Address pengguna">
                    <Dialog
                        key={data.open ? 'open' : 'closed'}
                        open={data.open}
                        onOpenChange={(open) => setData('open', open)}
                    >
                        {permissions['master-data.ip-address.create'] &&
                            <DialogTrigger className="px-4 py-2 flex items-center gap-2 rounded-lg text-sm font-semibold text-gray-700 border hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-900 focus:outline-none" onClick={handleModalAdd}>
                                <PlusCircle className="size-4" /> <span className="hidden sm:inline-flex"> Ip Address</span>
                            </DialogTrigger>
                        }
                        <DialogContent className="p-0">
                            <DialogHeader className="p-4 border-b">
                                <DialogTitle>{data.isUpdate ? 'Ubah' : 'Tambah'} Ip address</DialogTitle>
                                <DialogDescription className="text-sm">
                                    Form ini digunakan untuk {data.isUpdate ? 'mengubah data ip address' : 'menambahkan data ip address'}
                                </DialogDescription>
                            </DialogHeader>
                            <form onSubmit={storeData}>
                                <div className="p-4">
                                     <div className="mb-4 flex flex-col gap-2">
                                        <Label>Kode </Label>
                                        <Input type="text" name="kode" value={data.kode} onChange={(e) => setData('kode', e.target.value)}  placeholder="Masukkan kode ip address"/>
                                        <p className="text-red-500 text-xs">{errors.kode}</p>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>Ip Address </Label>
                                        <Input type="text" name="ip_address" value={data.ipAddress} onChange={(e) => setData('ipAddress', e.target.value)} placeholder="Masukkan ip address"/>
                                        <p className="text-red-500 text-xs">{errors.ipAddress}</p>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>Keterangan </Label>
  <Textarea value={data.keterangan} onChange={(e) => setData('keterangan', e.target.value)} placeholder='Masukkan Keterangan'/>
                                        <p className="text-red-500 text-xs">{errors.keterangan}</p>
                                    </div>
                                     <div className="mb-4 flex flex-col gap-2">
                                        <Label>Status </Label>
                                        <Switch
                                            checked={data.status === 'aktif'}
                                            onCheckedChange={checked => setData('status', checked ? 'aktif' : 'nonaktif')}
                                        />
                                        <p className="text-red-500 text-xs">{errors.status}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button variant="outline" type="button" onClick={() => { reset(); setData('open', false); }}>
                                            <X/> Cancel
                                        </Button>
                                        <Button variant="default" type="submit" disabled={processing}>
                                            {processing ? <LoaderCircle className="animate-spin" /> : <Save /> } Simpan Data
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
                            url={route('master-data.ip-address.index')}
                            placeholder="Cari data ip address berdasarkan kode, ip address atau keterangan"
                        />
                    </div>
                    <TableCard>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                <TableHead className="w-[10px] text-center">No</TableHead>
                                <TableHead>Kode</TableHead>
                                <TableHead>Ip Address</TableHead>
                                <TableHead>Keterangan</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="w-[10px] text-center">Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {safeIpAddress.data.length === 0 ? (
                                    <TableEmpty colSpan={6} message="Ip Address"/>
                                ) : (
                                    safeIpAddress.data.map((address, index) => (
                                        <TableRow key={address.id}>
                                            <TableCell className="text-center">{++index + (safeIpAddress.current_page - 1) * safeIpAddress.per_page}</TableCell>
                                            <TableCell>{address.kode}</TableCell>
                                            <TableCell>{address.ip_address}</TableCell>
                                            <TableCell>{address.keterangan}</TableCell>
                                            <TableCell>{address.status}</TableCell>
                                            <TableCell className="flex items-center justify-center gap-2">
                                            {(permissions['master-data.ip-address.update'] || permissions['master-data.ip-address.delete']) && (
                                                <ActionButton
                                                    permissionPrefix="master-data.ip-address"
                                                    isModal={true}
                                                    actionEdit={() => handleModalUpdate(address)}
                                                    actionDelete={() => handleModalDelete(address)}
                                                />
                                            )}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableCard>
                    <ModalDelete open={deleteModal} onOpenChange={setDeleteModal} url={route('master-data.ip-address.destroy', data.id)}/>
                    <PagePagination data={paginationData}/>
                </div>
            </div>
        </>
    );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page}/>
