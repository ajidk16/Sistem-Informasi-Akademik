import { ActionButton } from '@/components/action-button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PembayaranDetail } from '@/types/mahasiswa/mahasiswa';
import { formatDateIndonesian, usePermissionsMap } from '@/utils';
import { usePage } from '@inertiajs/react';
import { TypeProps } from '..';
import AddModal from './add-modal';
import TagihanStore from './store';

const Tagihan = () => {
    const { pembayaran_detail } = usePage<TypeProps>().props;
    const { setOpen, setEditing, setType } = TagihanStore();

    const permissions = usePermissionsMap(['mahasiswa.pembayaran_online.update']);

    const handleEdit = (item: PembayaranDetail) => {
        setOpen(true);
        setEditing(item);
        setType('edit');
    };

    return (
        <Card>
            <CardContent>
                <TableCard>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>#</TableHead>
                                <TableHead>Nomor</TableHead>
                                <TableHead>Tanggal</TableHead>
                                <TableHead>Kode Transaksi</TableHead>
                                <TableHead>Total</TableHead>
                                <TableHead>Opsi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {pembayaran_detail?.length > 0 ? (
                                pembayaran_detail?.map((item, index) => (
                                    <TableRow key={item?.id}>
                                        <TableCell>{index + 1}</TableCell>
                                        <TableCell>-</TableCell>
                                        <TableCell>{formatDateIndonesian(item?.pembayaran?.tanggal)}</TableCell>
                                        <TableCell>{item?.pembayaran?.no_trx}</TableCell>
                                        <TableCell>{item?.jumlah}</TableCell>
                                        <TableCell>
                                            {permissions['mahasiswa.pembayaran_online.update'] && (
                                                <ActionButton
                                                    permissionPrefix="mahasiswa.pembayaran_online"
                                                    isModal={true}
                                                    actionEdit={() => handleEdit(item)}
                                                />
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={6} className="text-center">
                                        Tidak ada data pembayaran
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableCard>
            </CardContent>
            <AddModal />
        </Card>
    );
};

export default Tagihan;
