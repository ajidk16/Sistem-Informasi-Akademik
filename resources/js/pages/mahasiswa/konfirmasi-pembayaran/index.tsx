import { Header } from '@/components/header';
import { AsyncComboboxField } from '@/components/shared/async-combobox-field';
import { ComboboxField } from '@/components/shared/combobox-field';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { formatRupiah } from '@/utils';
import { Head } from '@inertiajs/react';
import { useState } from 'react';
import AddModal from './add-modal';
import KonfirmasiPembayaranStore from './store';

const Index = () => {
    const { setOpen } = KonfirmasiPembayaranStore();

    const [input, setInput] = useState({
        mahasiswa_id: '',
        tahun_id: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission
        console.log('Form submitted:', input);
    };

    return (
        <div>
            <Head title="Konfirmasi Pembayaran Mahasiwa Manual" />
            <Header title="Konfirmasi Pembayaran Mahasiwa Manual" />
            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Cari Mahasiswa</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                        <AsyncComboboxField
                            label="Nim / Nama Mahasiswa"
                            placeholder="Cari mahasiswa berdasarkan NIM atau nama..."
                            endpoint="/api/v1/master-data/mahasiswa/search"
                            value={input.mahasiswa_id}
                            onValueChange={(value) => setInput({ ...input, mahasiswa_id: value })}
                            searchPlaceholder="Ketik NIM atau nama mahasiswa..."
                            emptyMessage="Nim / Nama Mahasiswa tidak ditemukan"
                        />
                        <ComboboxField
                            label="Tahun Akademik"
                            placeholder="Pilih tahun akademik"
                            value={input.tahun_id}
                            onChange={(value) => setInput({ ...input, tahun_id: value })}
                            options={[
                                {
                                    value: '1',
                                    label: '2021/2022',
                                },
                            ]}
                        />
                    </div>
                    <Button onClick={handleSubmit}>Simpan Password Baru</Button>
                </CardContent>
            </Card>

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
                                    <TableCell>Blm set</TableCell>
                                    <TableCell>Rp. {formatRupiah(10000)}</TableCell>
                                    <TableCell>Rp. {formatRupiah(0)}</TableCell>
                                    <TableCell>Rp. {formatRupiah(0)}</TableCell>
                                    <TableCell>Rp. {formatRupiah(0)}</TableCell>
                                    <TableCell>Rp. {formatRupiah(10000)}</TableCell>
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
                        <Button onClick={() => setOpen(true)}>Konfirmasi Pembayaran</Button>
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
                                <TableRow>
                                    <TableCell>1</TableCell>
                                    <TableCell>Biaya Kuliah</TableCell>
                                    <TableCell>Transfer Bank</TableCell>
                                    <TableCell>BCA</TableCell>
                                    <TableCell>Rp. {formatRupiah(10000)}</TableCell>
                                    <TableCell>
                                        <Avatar>
                                            <AvatarImage src="#" alt="Bukti Pembayaran" />
                                            <AvatarFallback>BP</AvatarFallback>
                                        </Avatar>
                                    </TableCell>
                                    <TableCell>Menunggu</TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </TableCard>
                </CardContent>
            </Card>
            <AddModal />
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
