import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { TrxBipotMahasiswa } from '@/types/mahasiswa/mahasiswa';
import { formatRupiah } from '@/utils';
import { router, usePage } from '@inertiajs/react';
import { Banknote } from 'lucide-react';
import { useMemo } from 'react';
import { TypeProps } from '..';

const Bipot = () => {
    const { trx_bipot_mahasiswa } = usePage<TypeProps>().props;

    const url = useMemo(() => new URL(window.location.href), []);

    const handleTagihan = (item: TrxBipotMahasiswa) => {
        const params = new URLSearchParams(url.search);
        router.get(route('mahasiswa.pembayaran-online.buat-tagihan', { id: item.id }), Object.fromEntries(params));
    };

    return (
        <Card>
            <CardContent>
                <TableCard>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>#</TableHead>
                                <TableHead>Nama Bipot</TableHead>
                                <TableHead>Jumlah x Besar</TableHead>
                                <TableHead>Total</TableHead>
                                <TableHead>Dibayar</TableHead>
                                <TableHead className="w-20">Keterangan</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {trx_bipot_mahasiswa.length > 0 ? (
                                trx_bipot_mahasiswa.map((item, index) => (
                                    <TableRow key={item.id}>
                                        <TableCell>{index + 1}</TableCell>
                                        <TableCell>{item?.bipot?.nama}</TableCell>
                                        <TableCell>
                                            {item.jumlah} x Rp. {formatRupiah(item.nominal)}
                                        </TableCell>
                                        <TableCell>Rp. {formatRupiah(item.jumlah * item.nominal)}</TableCell>
                                        <TableCell>Rp. {formatRupiah(item.bayar)}</TableCell>
                                        <TableCell>
                                            <Button size="sm" onClick={() => handleTagihan(item)}>
                                                <Banknote size={16} /> Buat Tagihan
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={6} className="text-center">
                                        Tidak ada data
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                        <TableFooter>
                            <TableRow>
                                <TableCell className="text-end" colSpan={3}>
                                    Total
                                </TableCell>
                                <TableCell>
                                    Rp. {formatRupiah(trx_bipot_mahasiswa.reduce((acc, item) => acc + item.jumlah * item.nominal, 0))}
                                </TableCell>
                                <TableCell colSpan={2}>Rp. {formatRupiah(trx_bipot_mahasiswa.reduce((acc, item) => acc + item.bayar, 0))}</TableCell>
                            </TableRow>
                        </TableFooter>
                    </Table>
                </TableCard>
            </CardContent>
        </Card>
    );
};

export default Bipot;
