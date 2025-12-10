import React from "react";
import { useTranslation } from 'react-i18next';
import '@/i18n';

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
import AppLayout  from "@/layouts/app-layout";
import { PageProps } from "@/types/index";
import { Button } from "@/components/ui/button";
import { PlusCircle,Edit,Printer} from "lucide-react";

import { Head,Link, usePage} from "@inertiajs/react";
import { Header } from "@/components/header";
import { usePermissionsMap } from '@/utils/has-permissions';
import { mapPaginationData } from '@/utils/pagination-map';
import PagePagination from "@/components/page-pagination";
import { TahunAkademik, TahunAkademikLink } from "@/types/kabaa/tahun-akademik";
import { Prodi } from "@/types/master-data/prodi";
import { Program } from "@/types/master-data/program";

interface IndexProps extends PageProps {
    tahunAkademik: {
      data: TahunAkademik[];
      links: TahunAkademikLink[];
      current_page: number,
      per_page: number,
    };
    prodi: Prodi[];
    program: Program[];
    currentPage: number;
    perPage: number;
}

export default function Index() {
    const { t } = useTranslation();
    const { tahunAkademik, currentPage, perPage } = usePage<IndexProps>().props;

    const permissions = usePermissionsMap([
                                    'kabaa.tahun-akademik.create',
                                    'kabaa.tahun-akademik.update',
                                    'kabaa.tahun-akademik.delete',
                                ]);
    const paginationData = mapPaginationData(tahunAkademik);



    return (
        <>
            <Head title={t('tahun_akademik.title')} />
            <div className="w-full">
                <Header title={t('tahun_akademik.title')} subtitle={t('tahun_akademik.subtitle')}>
                    {permissions['kabaa.tahun-akademik.create'] &&
                        <Button asChild variant='outline'>
                            <Link href={route('kabaa.tahun-akademik.create')}>
                                <PlusCircle className="size-4"/> <span className="hidden sm:inline-flex">{t('tahun_akademik.tambah')}</span>
                            </Link>
                        </Button>
                    }
                </Header>
                <div className="p-6">
                    <div className="mb-5">
                        <TableFilter
                            withFilterPage
                            currentPage={currentPage}
                            perPage={perPage}
                            url={route('kabaa.tahun-akademik.index')}
                            placeholder={t('tahun_akademik.cari_data')}
                        />
                    </div>
                    <TableCard>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[10px] text-center">{t('tahun_akademik.aksi')}</TableHead>
                                    <TableHead>{t('tahun_akademik.kode')}</TableHead>
                                    <TableHead>{t('tahun_akademik.nama')}</TableHead>
                                    <TableHead>{t('tahun_akademik.perkuliahan')}</TableHead>
                                    <TableHead>{t('tahun_akademik.krs')}</TableHead>
                                    <TableHead>{t('tahun_akademik.pembayaran')}</TableHead>
                                    <TableHead>{t('tahun_akademik.uts')}</TableHead>
                                    <TableHead>{t('tahun_akademik.uas')}</TableHead>
                                    <TableHead>{t('tahun_akademik.penilaian')}</TableHead>
                                    <TableHead>{t('tahun_akademik.status')}</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {tahunAkademik.data.length === 0 ? (
                                    <TableEmpty colSpan={10} message={t('tahun_akademik.empty')}/>
                                ) : (
                                    tahunAkademik.data.map((tahun) => (
                                        <TableRow key={tahun.id}>
                                            {/* Aksi */}
                                            <TableCell className="flex flex-col gap-2 items-center justify-center">
                                                <Link href={route('kabaa.tahun-akademik.show',tahun.id)} target="_blank" rel="noopener noreferrer"><Printer size={18} className="my-2"/></Link>
                                                <Link href={route('kabaa.tahun-akademik.edit',tahun.id)}> <Edit size={18} /></Link>
                                            </TableCell>
                                            {/* Kode */}
                                            <TableCell className="font-bold text-green-700">{tahun.tahun}</TableCell>
                                            {/* Nama Tahun */}
                                            <TableCell>
                                                <div className="font-bold ">{tahun.nama_tahun_akademik}</div>
                                            </TableCell>
                                            {/* Perkuliahan */}
                                            <TableCell>
                                                <div>{tahun.waktu_kuliah_mulai ? tahun.waktu_kuliah_mulai : <span className="text-gray-400">-</span>}</div>
                                                <hr className="my-2" />
                                                <div>{tahun.waktu_kuliah_selesai ? tahun.waktu_kuliah_selesai : <span className="text-gray-400">-</span>}</div>
                                            </TableCell>
                                            {/* KRS */}
                                            <TableCell>
                                                <div>{tahun.waktu_krs_mulai ? tahun.waktu_krs_mulai : <span className="text-gray-400">-</span>}</div>
                                                 <hr className="my-2" />
                                                <div>{tahun.waktu_krs_selesai ? tahun.waktu_krs_selesai : <span className="text-gray-400">-</span>}</div>
                                            </TableCell>
                                            {/* Pembayaran */}
                                            <TableCell>
                                                <div>{tahun.waktu_bayar_mulai ? tahun.waktu_bayar_mulai : <span className="text-gray-400">-</span>}</div>
                                                 <hr className="my-2" />
                                                <div>{tahun.waktu_bayar_selesai ? tahun.waktu_bayar_selesai : <span className="text-gray-400">-</span>}</div>
                                            </TableCell>
                                            {/* UTS */}
                                            <TableCell>
                                                <div>{tahun.waktu_uts_mulai ? tahun.waktu_uts_mulai : <span className="text-gray-400">-</span>}</div>
                                                 <hr className="my-2"/>
                                                <div>{tahun.waktu_uts_selesai ? tahun.waktu_uts_selesai : <span className="text-gray-400">-</span>}</div>
                                            </TableCell>
                                            {/* UAS */}
                                            <TableCell>
                                                <div>{tahun.waktu_uas_mulai ? tahun.waktu_uas_mulai : <span className="text-gray-400">-</span>}</div>
                                                 <hr className="my-2" />
                                                <div>{tahun.waktu_uas_selesai ? tahun.waktu_uas_selesai : <span className="text-gray-400">-</span>}</div>
                                            </TableCell>
                                            {/* Penilaian */}
                                            <TableCell>
                                                <div>{tahun.tanggal_nilai ? tahun.tanggal_nilai : <span className="text-gray-400">-</span>}</div>
                                            </TableCell>
                                            {/* NA (Status) */}
                                            <TableCell>
                                                {tahun.status ? (
                                                    <span className="bg-green-500 text-white px-2 py-1 rounded text-xs">{t('tahun_akademik.aktif')}</span>
                                                ) : (
                                                    <span className="bg-red-500 text-white px-2 py-1 rounded text-xs">{t('tahun_akademik.nonaktif')}</span>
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

Index.layout = (page: React.ReactNode) => <AppLayout children={page}/>
