import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatDateIndonesian } from '@/utils';
import { usePage } from '@inertiajs/react';
import { BookOpen, Ellipsis, FileText, Printer, Trash2 } from 'lucide-react';
import { Fragment } from 'react/jsx-runtime';
import { TypeData } from '..';

interface ActionDropdownProps {
    onCetakBPM?: () => void;
    onCetakPDF?: () => void;
    onCetakPassbook?: () => void;
    onDelete?: () => void;
}

const ActionDropdown = ({ onCetakBPM, onCetakPDF, onCetakPassbook, onDelete }: ActionDropdownProps) => {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild className='cursor-pointer'>
                <Ellipsis size={24} />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={onCetakBPM}>
                    <Printer className="mr-2 h-4 w-4" />
                    Cetak BPM
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onCetakPDF}>
                    <FileText className="mr-2 h-4 w-4" />
                    Cetak PDF
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onCetakPassbook}>
                    <BookOpen className="mr-2 h-4 w-4" />
                    Cetak Passbook
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive" onClick={onDelete}>
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

const BayarTarik = () => {
    const { pembayaran } = usePage<TypeData>().props;

    console.log('pembayaran', pembayaran);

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
                                <TableHead>Tanggal</TableHead>
                                <TableHead>Nomor Bukti</TableHead>
                                <TableHead>Kode Transaksi</TableHead>
                                <TableHead>Jumlah</TableHead>
                                <TableHead>Keterangan</TableHead>
                                <TableHead>Opsi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {pembayaran.length > 0 ? (
                                pembayaran.map((item, idx) => (
                                    <Fragment key={`uts-${idx}`}>
                                        <TableRow className="cursor-pointer hover:bg-muted/50">
                                            <TableCell>
                                                <div className="flex items-center gap-1.5">{idx + 1}</div>
                                            </TableCell>
                                            <TableCell>{formatDateIndonesian(item?.tanggal.toString())}</TableCell>
                                            <TableCell>{item.no_trx}</TableCell>
                                            <TableCell>{item?.detail_pembayaran?.bipot_mahasiswa?.kode_sk ??'-'}</TableCell>
                                            <TableCell>{item?.jumlah ?? '-'}</TableCell>
                                            <TableCell>{item?.keterangan ?? '-'}</TableCell>
                                            <TableCell>
                                                <ActionDropdown
                                                    onCetakBPM={() => {
                                                        // Handle cetak BPM
                                                        console.log('Cetak BPM', item);
                                                    }}
                                                    onCetakPDF={() => {
                                                        // Handle cetak PDF
                                                        console.log('Cetak PDF', item);
                                                    }}
                                                    onCetakPassbook={() => {
                                                        // Handle cetak passbook
                                                        console.log('Cetak Passbook', item);
                                                    }}
                                                    onDelete={() => {
                                                        // Handle delete
                                                        console.log('Delete', item);
                                                    }}
                                                />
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

export default BayarTarik;
