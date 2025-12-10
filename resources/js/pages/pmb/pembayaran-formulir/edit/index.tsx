import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Pembayaran } from '@/types/mahasiswa/mahasiswa';
import { formatRupiah } from '@/utils';
import { Head, usePage } from '@inertiajs/react';
import { ArrowLeft, CheckCircle, Send } from 'lucide-react';
import { useState } from 'react';
import Modal from './modal';

type EditProps = {
    pembayaran: {
        data: Pembayaran[];
    };
    currentPage: number;
    perPage: number;
    id: string;
};

const Edit = () => {
    const { pembayaran, currentPage, perPage, id } = usePage<EditProps>().props;
    const [open, setOpen] = useState(false);
    const [data, setdata] = useState<Pembayaran | undefined>();

    const handleEdit = (item: Pembayaran) => {
        setdata(item);
        setOpen(true);
    };

    return (
        <div>
            <Head title="Detail Pembayaran Formulir" />
            <div>
                <Header title="Detail Pembayaran Formulir">
                    <Button variant="outline" onClick={() => history.back()}>
                        <ArrowLeft size={16} /> Kembali
                    </Button>
                </Header>
            </div>
            <div className="w-full px-6 py-2">
                <TableFilter
                    withFilterPage={true}
                    currentPage={currentPage}
                    perPage={perPage}
                    placeholder="Cari pembayaran..."
                    url={route('pmb.pembayaran-formulir.edit', { id })}
                />
                <TableCard className="mt-6">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>No</TableHead>
                                <TableHead>NIK</TableHead>
                                <TableHead>Nama</TableHead>
                                <TableHead>No. Aplikan</TableHead>
                                <TableHead>Prodi</TableHead>
                                <TableHead>Nominal</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {pembayaran?.data?.length > 0 ? (
                                <>
                                    {pembayaran.data.map((item, index) => (
                                        <TableRow key={item.id}>
                                            <TableCell>{index + 1}</TableCell>
                                            <TableCell>{item?.pmb_formulir?.biodata?.nik}</TableCell>
                                            <TableCell>{item?.pmb_formulir?.nama}</TableCell>
                                            <TableCell>{item?.pmb_formulir?.noaplikan}</TableCell>
                                            <TableCell>
                                                {item?.pmb_formulir?.prodi?.kode_prodi} - {item?.pmb_formulir?.prodi?.nama_prodi}
                                            </TableCell>
                                            <TableCell>Rp. {formatRupiah(item?.jumlah)}</TableCell>
                                            <TableCell>{item?.status}</TableCell>
                                            <TableCell>
                                                {item?.status === 'success' ? (
                                                    <div className='flex items-center space-x-2'>
                                                        <CheckCircle size={16} /> <span>Pembayaran Berhasil</span>
                                                    </div>
                                                ) : (
                                                    <Button variant="default" onClick={() => handleEdit(item)}>
                                                        <Send size={16} /> Konfirmasi Pembayaran
                                                    </Button>
                                                )}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </>
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={7} className="text-center">
                                        Tidak ada data
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableCard>
            </div>
            <Modal open={open} onClose={setOpen} detail={data} />
        </div>
    );
};

export default Edit;

Edit.layout = (page: React.ReactNode) => <AppLayout children={page} />;
