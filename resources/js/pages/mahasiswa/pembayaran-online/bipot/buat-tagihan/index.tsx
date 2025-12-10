import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCard, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { TrxBipotMahasiswa } from '@/types/mahasiswa/mahasiswa';
import { formatRupiah } from '@/utils';
import { Head, usePage } from '@inertiajs/react';
import { ArrowLeft, ArrowLeftRight } from 'lucide-react';
import { useState } from 'react';
import { Fragment } from 'react/jsx-runtime';
import { TypeProps } from '../..';
import { useModalStore } from '../../store';
import Modal from './modal';

const BuatTagihan = () => {
    const { trx_bipot_mahasiswa } = usePage<TypeProps>().props;
    const { openModal } = useModalStore();

    const [bipotMahasiswa, setBipotMahasiswa] = useState<TrxBipotMahasiswa[]>(trx_bipot_mahasiswa.map((item) => ({ ...item, dibayar: 0 })));

    const handleInputChange = (item: TrxBipotMahasiswa, value: string) => {
        const numericValue = value === '' ? 0 : Number(value);
        const updatedItem = { ...item, dibayar: numericValue };

        setBipotMahasiswa((prev) => {
            const updated = [...prev];
            const index = updated.findIndex((i) => i.id === item.id);
            if (index !== -1) {
                updated[index] = updatedItem;
            }
            return updated;
        });
    };

    const handleBuatTagihan = () => {
        openModal('buat-tagihan', bipotMahasiswa);
    };

    return (
        <Fragment>
            <Head title="Pembayaran Mahasiswa" />
            <Header title="Pembayaran Mahasiswa">
                <Button onClick={() => history.back()} variant="outline">
                    <ArrowLeft size={16} /> Kembali
                </Button>
            </Header>
            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Detail Tagihan</CardTitle>
                </CardHeader>
                <CardContent>
                    <TableCard>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>#</TableHead>
                                    <TableHead>Nama Biaya</TableHead>
                                    <TableHead>Jumlah Biaya</TableHead>
                                    <TableHead>Subtotal</TableHead>
                                    <TableHead>Sudah dibayar</TableHead>
                                    <TableHead>Sisa</TableHead>
                                    <TableHead>Nominal</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {bipotMahasiswa?.length > 0 ? (
                                    bipotMahasiswa?.map((item, index) => (
                                        <TableRow key={item.id}>
                                            <TableCell>{index + 1}</TableCell>
                                            <TableCell>{item?.bipot?.nama}</TableCell>
                                            <TableCell>
                                                {item.jumlah} x Rp. {formatRupiah(item.nominal)}
                                            </TableCell>
                                            <TableCell>Rp. {formatRupiah(item.jumlah * item.nominal)}</TableCell>
                                            <TableCell>Rp. {formatRupiah(item.bayar)}</TableCell>
                                            <TableCell>Rp. {formatRupiah(item.jumlah * item.nominal - item.bayar)}</TableCell>
                                            <TableCell>
                                                <Input
                                                    type="text"
                                                    value={item.dibayar > 0 ? `Rp. ${formatRupiah(item.dibayar)}` : ''}
                                                    placeholder="Rp. 0"
                                                    onChange={(e) => {
                                                        const cleanValue = e.target.value.replace(/Rp\.\s?|\.(?=\d{3})/g, '');
                                                        const numericValue = cleanValue.replace(/[^0-9]/g, '');
                                                        handleInputChange(item, numericValue);
                                                    }}
                                                    onFocus={(e) => {
                                                        e.target.value = item.dibayar > 0 ? item.dibayar.toString() : '';
                                                    }}
                                                    onBlur={(e) => {
                                                        if (item.dibayar > 0) {
                                                            e.target.value = `Rp. ${formatRupiah(item.dibayar)}`;
                                                        }
                                                    }}
                                                />
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={7} className="text-center">
                                            Tidak ada data
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>

                            <TableFooter>
                                <TableRow>
                                    <TableCell colSpan={6} className="text-end">
                                        Total
                                    </TableCell>
                                    <TableCell>
                                        <b>Rp. {formatRupiah(bipotMahasiswa.reduce((total, item) => total + item.dibayar, 0))}</b>
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell colSpan={7} className="text-end">
                                        <Button onClick={handleBuatTagihan}>
                                            <ArrowLeftRight size={16} /> Buat Tagihan
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            </TableFooter>
                        </Table>
                    </TableCard>
                    <div className="mt-6 space-y-4">
                        <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
                            <h3 className="mb-2 font-medium text-blue-900">Berikut beberapa ketentuan pembayaran dengan Metode Transfer:</h3>
                            <ul className="space-y-1 text-sm text-blue-800">
                                <li>• Sebelum melanjurkan ke pembayaran, pastikan tagihan Anda sudah sesuai.</li>
                                <li>
                                    • <strong>Pastikan anda mentransfer sesuai dengan jumlah tagihan yang tertera.</strong>
                                </li>
                                <li>• Apabila tagihan tidak ada, jangan melakukan transfer.</li>
                                <li>
                                    • Jika terdapat beberapa tagihan, pembayaran harus dilakukan secara urut dari yang paling atas, tidak bisa
                                    dilakukan sekali untuk sejumlah total tagihan.
                                </li>
                            </ul>
                        </div>
                    </div>
                </CardContent>
            </Card>
            <Modal />
        </Fragment>
    );
};

export default BuatTagihan;

BuatTagihan.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
