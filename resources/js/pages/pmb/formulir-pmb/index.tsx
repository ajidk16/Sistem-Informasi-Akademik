import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Table, TableBody, TableCard, TableCell, TableEmpty, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { FormulirPmb } from '@/types/kapmb/setup-pmb/formulir-pmb';
import { PageProps } from '@/types/master-data';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { Edit, EllipsisVertical } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

interface IndexProps extends PageProps {
    FormulirPmb: {
        data: FormulirPmb[];
        current_page: number;
        per_page: number;
    };
    currentPage: number;
    perPage: number;
}

const Index = () => {
    const { FormulirPmb, currentPage, perPage } = usePage<IndexProps>().props;
    const { t } = useTranslation();

    // const permissions = usePermissionsMap(['pmb.formulir-pmb.create', 'pmb.formulir-pmb.update', 'pmb.formulir-pmb.delete']);

    return (
        <div className="min-h-screen bg-background">
            <Head title={t('pmb.title', 'Formulir PMB')} />
            <div className="w-full">
                <Header title={t('pmb.title', 'Formulir PMB')} subtitle={t('pmb.subtitle', 'List formulir PMB')}></Header>
                <div className="w-full px-6 py-2">
                    <TableFilter
                        placeholder="Cari formulir PMB..."
                        withFilterPage
                        currentPage={currentPage}
                        perPage={perPage}
                        url={route('pmb.formulir-pmb.index')}
                    />
                    <TableCard className="mt-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>#</TableHead>
                                    <TableHead>Aplikan</TableHead>
                                    <TableHead>PMB</TableHead>
                                    <TableHead>Nama</TableHead>
                                    <TableHead>Wa</TableHead>
                                    <TableHead>Asal Sekolah</TableHead>
                                    <TableHead>Program</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Pilihan</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {FormulirPmb.data.length === 0 ? (
                                    <TableEmpty colSpan={10} message="Tidak ada data formulir PMB" />
                                ) : (
                                    FormulirPmb.data.map((item) => (
                                        <TableRow key={item.id}>
                                            <TableCell>
                                                <Button size="icon" variant="outline" onClick={() => router.get(`/dashboard/pmb/formulir-pmb/${item.id}/data-pendaftar`)}>
                                                    <Edit size={16} />
                                                </Button>
                                                {/* {idx + 1 + (currentPage - 1) * perPage} */}
                                            </TableCell>
                                            <TableCell>{item.noaplikan}</TableCell>
                                            <TableCell>{item.nopmb}</TableCell>
                                            <TableCell>{item.nama}</TableCell>
                                            <TableCell>
                                                <Link href="https://wa.me/{item.biodata?.whatsapp}">{item.biodata?.whatsapp}</Link>
                                            </TableCell>
                                            <TableCell>{item.sekolah?.nama}</TableCell>
                                            <TableCell>{item.jenis_pendaftar_id}</TableCell>{' '}
                                            {/* asumsi jenis pendaftaran id ini relasi ke nama program (belum tau table mana) */}
                                            <TableCell>{item.status}</TableCell>
                                            <TableCell>{item.status}</TableCell>
                                            <TableCell>
                                                {/* {(permissions['pmb.formulir-pmb.update'] || permissions['pmb.formulir-pmb.delete']) && ( */}
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            className="hover:bg-blue-700 hover:text-white dark:hover:bg-blue-500"
                                                        >
                                                            <EllipsisVertical />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end" className="w-[200px]">
                                                        <DropdownMenuLabel>{t('pmb.aksi', 'Aksi')}</DropdownMenuLabel>
                                                        <DropdownMenuGroup>
                                                            <DropdownMenuItem>Pilih Kursi Tes</DropdownMenuItem>
                                                            <DropdownMenuItem>Cetak Kartu PMB</DropdownMenuItem>
                                                            <DropdownMenuItem>Enroll TPA</DropdownMenuItem>
                                                            <DropdownMenuItem>Luluskan</DropdownMenuItem>
                                                            <DropdownMenuItem>Surat Kelulusan</DropdownMenuItem>
                                                        </DropdownMenuGroup>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                                {/* // )} */}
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
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
