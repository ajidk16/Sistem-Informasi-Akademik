import React, { useState } from "react";
import AppLayout from "@/layouts/app-layout";
import { Head, useForm,usePage,Link } from "@inertiajs/react";
import { Header } from "@/components/header";
import { LoaderCircle, PlusCircle, Save,UserCheck, X ,Edit} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch"
import { usePermissionsMap } from '@/utils/has-permissions';
import { showSwal } from "@/utils/swal";
import {
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { Fakultas } from "@/types/master-data/fakultas";
import { PageProps } from '@/types';
import {
    TableCard,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
    TableEmpty,
} from "@/components/ui/table";
import { useTranslation } from 'react-i18next';

interface IndexProps extends PageProps {
    fakultas: {
      data: Fakultas[]; // Ganti any dengan Fakultas jika sudah diimport
      current_page: number,
      per_page: number;
    };
    currentPage: number;
    perPage: number;
}

// Tipe untuk prodi di list fakultas (hanya field yang dikirim backend)
type ProdiListItem = {
  id: number;
  kode_prodi: string;
  nama_prodi: string;
  jenjang: string;
  format_nim: string;
  batas_studi: number;
  status: "aktif" | "nonaktif";
};

export default function Index() {
    const { fakultas } = usePage<IndexProps>().props;
    const { t } = useTranslation();
    const [selectedFakultas, setSelectedFakultas] = useState(0);
     const { data, setData, post, processing, errors, reset, transform } = useForm({
            id: 0,
            kode_fakultas: '',
            nama_fakultas: '', // camelCase untuk state
            nama_institusi: '',
            pejabat_fakultas: '',
            nama_jabatan: '',
            status: 'aktif',
            open: false as boolean,
            isUpdate: false as boolean
        });
    const permissions = usePermissionsMap([
                'master-data.fakultas.create',
                'master-data.fakultas.update',
                'master-data.fakultas.delete',
            ]);
    // Mapping pagination data
    const handleModalAdd = () => {
        setData({
            id: 0,
            kode_fakultas: '',
            nama_fakultas: '',
            nama_institusi: '',
            pejabat_fakultas: '',
            nama_jabatan: '',
            status: 'aktif',
            open: true,
            isUpdate: false
        });
    };
    const handleModalUpdate = (fakultas: Fakultas) => {
            setData({
                id: fakultas.id,
                kode_fakultas: fakultas.kode_fakultas,
                nama_fakultas: fakultas.nama_fakultas, // camelCase untuk state
                nama_institusi: fakultas.nama_institusi, // camelCase untuk state
                pejabat_fakultas: fakultas.pejabat_fakultas,
                nama_jabatan: fakultas.nama_jabatan,
                status: fakultas.status,
                open: true,
                isUpdate: true
            });
        };
    transform((data) => ({
        ...data,
        _method: data.isUpdate ? 'put' : 'post',
    }))
    const storeData = async(e: React.FormEvent<HTMLFormElement>) => {
            e.preventDefault();

             const url = data.isUpdate
            ? route('master-data.fakultas.update', data.id)
            : route('master-data.fakultas.store');

            post(url, {
                onSuccess: () => {
                    showSwal({
                        title: t('form.success'),
                        text: data.isUpdate ? t('fakultas.data_updated') :  t('fakultas.data_created'),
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
			<Head title={t('fakultas.title')} />
			<div className="w-full">
				<Header title={t('fakultas.title')} subtitle={t('fakultas.subtitle')} />
				<div className="flex flex-col md:flex-row gap-6 p-6">
					{/* Kiri: Daftar Fakultas */}
					<div className="md:w-1/3 w-full bg-white rounded-lg shadow p-4">
						<div className="flex gap-2 mb-4">
							   <Dialog
                        key={data.open ? 'open' : 'closed'}
                        open={data.open}
                        onOpenChange={(open) => setData('open', open)}
                    >
                        {permissions['master-data.fakultas.create'] &&
                        <>
                            <DialogTrigger className="px-4 py-2 flex items-center gap-2 rounded-lg text-sm font-semibold text-gray-700 border hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-900 focus:outline-none" onClick={handleModalAdd}>
                                <PlusCircle className="size-4" /> <span className="hidden sm:inline-flex">{t('fakultas.add_fakultas')}</span>

                            </DialogTrigger>

                        </>

                        }
                        <DialogContent className="p-0">
                            <DialogHeader className="p-4 border-b">
                                <DialogTitle>{data.isUpdate ? t('form.edit') : t('form.add')} {t('sidebar.master_data.fakultas')}</DialogTitle>
                                <DialogDescription className="text-sm">
                                    {t('form.form_desc')} {data.isUpdate ? t('fakultas.form_desc_edit') : t('fakultas.form_desc_add')}
                                </DialogDescription>
                            </DialogHeader>
                            <form onSubmit={storeData}>
                                <div className="p-4">
                                     <div className="mb-4 flex flex-col gap-2">
                                        <Label>{t('fakultas.kode_fakultas')}</Label>
                                        <Input type="text" name="kode_fakultas" value={data.kode_fakultas} onChange={(e) => setData('kode_fakultas', e.target.value)}  placeholder={t('fakultas.masukkan_kode_fakultas')} />
                                        <p className="text-red-500 text-xs">{errors.kode_fakultas}</p>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>{t('fakultas.nama_fakultas')}</Label>
                                        <Input type="text" name="nama_fakultas" value={data.nama_fakultas} onChange={(e) => setData('nama_fakultas', e.target.value)} placeholder={t('fakultas.masukkan_nama_fakultas')}/>
                                        <p className="text-red-500 text-xs">{errors.nama_fakultas}</p>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>{t('fakultas.nama_institusi')}</Label>
                                        <Input type="text" name="nama_institusi" value={data.nama_institusi} onChange={(e) => setData('nama_institusi', e.target.value)} placeholder={t('fakultas.masukkan_nama_institusi')}/>
                                        <p className="text-red-500 text-xs">{errors.nama_institusi}</p>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>{t('fakultas.pejabat_fakultas')}</Label>
   <Input type="text" name="pejabat_fakultas" value={data.pejabat_fakultas} onChange={(e) => setData('pejabat_fakultas', e.target.value)} placeholder={t('fakultas.masukkan_pejabat_fakultas')}/>
                                        <p className="text-red-500 text-xs">{errors.pejabat_fakultas}</p>
                                    </div>
                                     <div className="mb-4 flex flex-col gap-2">
                                        <Label>{t('fakultas.nama_jabatan')}</Label>
   <Input type="text" name="pejabat_fakultas" value={data.nama_jabatan} onChange={(e) => setData('nama_jabatan', e.target.value)} placeholder={t('fakultas.masukkan_nama_jabatan')}/>
                                        <p className="text-red-500 text-xs">{errors.nama_jabatan}</p>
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
                                        <Button variant="danger" type="button" onClick={() => { reset(); setData('open', false); }}>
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

						</div>
						<table className="w-full text-sm">
							<thead>
								<tr className="text-left text-gray-600 border-b">
									<th className="py-1">{t('form.kode')}</th>
									<th>{t('sidebar.master_data.fakultas')}</th>
									<th>NA</th>
								</tr>
							</thead>
							<tbody>
								{fakultas.data.map((f: Fakultas, idx: number) => (
									<tr
										key={f.kode_fakultas}
										className={`hover:bg-blue-50 cursor-pointer ${selectedFakultas === idx ? "border-l-4 border-blue-600 bg-blue-50" : ""}`}
										onClick={() => setSelectedFakultas(idx)}
									>
										<td className="text-center py-2 align-center px-2">
                                            <Edit size={18} onClick= {() => handleModalUpdate(f)}/>
                                        </td>
										<td className="">
											<span className="inline-flex items-center gap-1">
												{/* <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" className="inline-block text-blue-600">
													<path d="M2 12V2h10v10H2zm2-2h6V4H4v6z" />
												</svg> */}
												<span className="text-blue-600 ">{f.nama_fakultas } ({f.kode_fakultas})</span>
											</span>
										</td>
										<td className="">
											{f.status === "aktif" && <span className="bg-green-500 text-white text-xs px-2 py-1 rounded">{t('fakultas.aktif')}</span>}
                                            {f.status === "nonaktif" && <span className="bg-red-500 text-white text-xs px-2 py-1 rounded">{t('fakultas.nonaktif')}</span>}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>

					{/* Kanan: Tabel Prodi */}
					<div className="md:w-2/3 w-full bg-white rounded-lg shadow p-4 overflow-x-auto">
						<div className="flex justify-between items-center mb-4">
							<h3 className="text-lg font-semibold">{t('fakultas.program_studi')}</h3>
							{/* {fakultas.data[selectedFakultas] && hasAnyPermission(['prodi create']) && ( */}
                             {permissions['master-data.fakultas.create'] &&
								<Button asChild variant='outline'>
									<Link href={route('master-data.prodi.create')}>
										<PlusCircle className="size-4"/> <span className="hidden sm:inline-flex">{t('fakultas.add_prodi')}</span>
									</Link>
								</Button>
}
							{/* )} */}
						</div>
						{fakultas.data[selectedFakultas] && (
						<div className="font-semibold text-lg text-center mb-2">

							{fakultas.data[selectedFakultas].kode_fakultas} <span className="ml-2">{fakultas.data[selectedFakultas].nama_fakultas}</span>
						</div>
						)}
                        <TableCard>
                        <Table title={t('users.table_title')} subtitle={t('users.table_subtitle')} icon={<UserCheck className="size-6 text-gray-700"/>}>

                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[10px] text-center">{t('form.kode')}</TableHead>
                                    <TableHead>{t('fakultas.program_studi')}</TableHead>
                                    <TableHead>{t('fakultas.jenjang')}</TableHead>
                                    <TableHead>{t('fakultas.format_nim')}</TableHead>
                                    <TableHead>{t('fakultas.batas_studi')}</TableHead>
                                    <TableHead className="w-[10px]">{t('form.status')}</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {fakultas.data[selectedFakultas]?.prodi?.length === 0 ? (
                                    <TableEmpty colSpan={6} message={t('form.prodi')} />
                                ) : (
                                    fakultas.data[selectedFakultas]?.prodi?.map((p: ProdiListItem) => (
                                        <TableRow key={p.id}>
                                            <TableCell className="flex items-center gap-2 justify-center">
                                                <Link href={route('master-data.prodi.edit', p.id)} className="text-blue-600 hover:text-blue-800">
                                                    <Edit size={16} />
                                                </Link>
                                                {p.kode_prodi}
                                            </TableCell>
                                            <TableCell>{p.nama_prodi}</TableCell>
                                            <TableCell>{p.jenjang}</TableCell>
                                            <TableCell>{p.format_nim}</TableCell>
                                            <TableCell>
                                            {p.batas_studi}
                                            </TableCell>
                                            <TableCell className="flex items-center justify-end gap-2">
                                            {p.status === 'aktif' && (
                                                <span className="bg-green-500 text-white text-xs px-2 py-1 rounded">{t('fakultas.aktif')}</span>
                                            )}
                                            {p.status === 'nonaktif' && (
                                                <span className="bg-red-500 text-white text-xs px-2 py-1 rounded">{t('fakultas.nonaktif')}</span>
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
		</>
	);
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
