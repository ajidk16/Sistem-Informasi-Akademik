import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatRupiah } from '@/utils';
import { usePage } from '@inertiajs/react';
import { Fragment } from 'react';
import { TypeProps } from '..';
import AddModal from './add-modal';
import KonfirmasiPembayaranStore from './store';

const KonfirmasiPembayaran = () => {
    const { summary, pembayaran } = usePage<TypeProps>().props;
    const { setOpen } = KonfirmasiPembayaranStore();

    return (
        <Fragment>
            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Summary Keuangan</CardTitle>
                </CardHeader>
                <CardContent>
                    <TableCard>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Bipot</TableHead>
                                    <TableHead>Total Biaya</TableHead>
                                    <TableHead>Total Potongan</TableHead>
                                    <TableHead>Total Bayar</TableHead>
                                    <TableHead>Total Penarikan</TableHead>
                                    <TableHead>Sisa</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <TableRow>
                                    <TableCell>
                                        <Badge variant="destructive">Blm set</Badge>
                                    </TableCell>
                                    <TableCell>Rp. {formatRupiah(summary?.total_biaya)}</TableCell>
                                    <TableCell>Rp. {formatRupiah(0)}</TableCell>
                                    <TableCell>Rp. {formatRupiah(summary?.total_bayar)}</TableCell>
                                    <TableCell>Rp. {formatRupiah(0)}</TableCell>
                                    <TableCell>Rp. {formatRupiah(summary?.total_biaya - summary?.total_bayar)}</TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </TableCard>
                </CardContent>
            </Card>

            <Card className="m-4">
                <CardHeader>
                    <div className="flex items-center justify-between gap-4">
                        <CardTitle>Daftar Pembayaran</CardTitle>
                        <Button className="hidden" onClick={() => setOpen(true)}>
                            Konfirmasi Pembayaran
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <TableCard>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>#</TableHead>
                                    <TableHead>Untuk</TableHead>
                                    <TableHead>Cara Pembayaran</TableHead>
                                    <TableHead>Ke Rekening</TableHead>
                                    <TableHead>Jumlah</TableHead>
                                    <TableHead>Bukti</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {pembayaran?.length > 0 ? (
                                    pembayaran.map((item, index) => (
                                        <TableRow key={item?.id}>
                                            <TableCell>{index + 1}</TableCell>
                                            <TableCell>{item?.rekening?.nama_rekening ?? '-'}</TableCell>
                                            <TableCell>{item?.metode_pembayaran ?? '-'}</TableCell>
                                            <TableCell>{item?.rekening?.bank ?? '-'}</TableCell>
                                            <TableCell>Rp. {formatRupiah(item?.jumlah) ?? '0'}</TableCell>
                                            <TableCell>
                                                <Avatar>
                                                    <AvatarImage src={'#'} alt="Bukti Pembayaran" />
                                                    <AvatarFallback>BP</AvatarFallback>
                                                </Avatar>
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant={item?.status === '1' ? 'yellow' : 'green'}>
                                                    {item?.status === '1' ? 'Pending' : 'Lunas'}
                                                </Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={7} className="text-center">
                                            Tidak ada data pembayaran
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableCard>
                </CardContent>
            </Card>
            <AddModal />
        </Fragment>
    );
};

export default KonfirmasiPembayaran;
