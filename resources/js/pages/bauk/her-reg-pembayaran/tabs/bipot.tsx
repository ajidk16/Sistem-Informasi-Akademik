import { ActionButton } from '@/components/action-button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { TrxBipotMahasiswa } from '@/types/mahasiswa/mahasiswa';
import { usePermissionsMap } from '@/utils/has-permissions';
import { usePage } from '@inertiajs/react';
import { Fragment } from 'react/jsx-runtime';
import { TypeData } from '..';
import useHerRegPembayaranStore from '../store';

const Bipot = () => {
    const { trx_bipot_mahasiswa } = usePage<TypeData>().props;
    const permissions = usePermissionsMap(['bauk.her-reg-pembayaran.index', 'bauk.her-reg-pembayaran.create', 'bauk.her-reg-pembayaran.update']);
    const { setBipot, setEditing, setType } = useHerRegPembayaranStore();

    const handleEdit = (item: TrxBipotMahasiswa) => {
        setEditing(item);
        setType('edit');
        setBipot(true);
    };

    return (
        <Card className="">
            <CardHeader>
                <CardTitle>Daftar Biaya & Potongan (BIPOT)</CardTitle>
            </CardHeader>
            <CardContent className="-mt-4">
                <TableFilter
                    withFilterPage={true}
                    currentPage={1}
                    perPage={10}
                    url={route('kapmb.setup-pmb.gelombang.index')}
                    placeholder="Cari Cetak Kartu uts..."
                />
                <TableCard className="mt-6">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>#</TableHead>
                                <TableHead>Nama BIPOT</TableHead>
                                <TableHead>Jumlah x Besar</TableHead>
                                <TableHead>Total</TableHead>
                                <TableHead>Dibayar</TableHead>
                                <TableHead>Catatan</TableHead>
                                <TableHead>Opsi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {trx_bipot_mahasiswa.length > 0 ? (
                                trx_bipot_mahasiswa.map((item, idx) => (
                                    <Fragment key={`uts-${idx}`}>
                                        <TableRow className="cursor-pointer hover:bg-muted/50">
                                            <TableCell>
                                                <div className="flex items-center gap-1.5">{idx + 1}</div>
                                            </TableCell>
                                            <TableCell>{item?.bipot?.nama}</TableCell>
                                            <TableCell>{`${item?.jumlah} x ${item?.nominal}`}</TableCell>
                                            <TableCell>{item?.jumlah * item?.nominal}</TableCell>
                                            <TableCell>{item?.bayar ?? '-'}</TableCell>
                                            <TableCell>{item?.catatan ?? '-'}</TableCell>
                                            <TableCell>
                                                {permissions['bauk.her-reg-pembayaran.update'] && (
                                                    <ActionButton
                                                        permissionPrefix="bauk.her-reg-pembayaran"
                                                        isModal={true}
                                                        actionEdit={() => handleEdit(item)}
                                                    />
                                                )}
                                            </TableCell>
                                        </TableRow>
                                    </Fragment>
                                ))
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
            </CardContent>
        </Card>
    );
};

export default Bipot;
