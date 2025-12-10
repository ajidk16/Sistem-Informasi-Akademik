import { Header } from '@/components/header';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { ArrowUpDown, Edit, Plus, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import AddModal from './add-modal';

const NilaiTransfer = () => {
    const [open, setOpen] = useState(false);
    const mahasiswa = [
        { label: 'Mahasiswa', value: 'dkaji' },
        { label: 'NIM', value: '109220640081' },
        { label: 'Program Studi', value: 'TEKNIK INFORMATIKA' },
        { label: 'Program/Kelompok', value: 'Regular (R) SHIFT(3)' },
        { label: 'Pegawai P.A.', value: 'Belum diset' },
        { label: 'Masa Studi', value: '20221 − 20281' },
        { label: 'Sesi / Jumlah SKS', value: '/' },
        { label: 'Status Awal/Smst/Mhsw', value: 'RPL Transfer SKS(RPLT) | Aktif() | Aktif(A)' },
    ];

    return (
        <div className="bg-background">
            <Head title="Rekognisi Pembelajaran Lampau (RPL)" />
            <Header title="Rekognisi Pembelajaran Lampau (RPL)" subtitle="">
                <Button variant="default" size="sm" onClick={() => setOpen(true)}>
                    <Plus size={16} /> Tambah Matakuliah Konversi
                </Button>
            </Header>

            <Card className="mx-4 my-6">
                <CardHeader>
                    <h2 className="text-lg font-semibold tracking-tight">Data Mahasiswa</h2>
                </CardHeader>
                <CardContent className="flex flex-col items-start gap-6 sm:flex-row">
                    <Avatar className="h-full w-56 rounded-md border">
                        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                        <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                    <div className="grid w-full grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                        {mahasiswa.map((item) => (
                            <div key={item.label} className="flex flex-col">
                                <span className="text-sm text-muted-foreground">{item.label}</span>
                                <span className="font-medium">{item.value}</span>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <div className="mx-4 mb-6">
                <TableCard>
                    {/* <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>#</TableHead>
                                <TableHead>Tahun</TableHead>
                            </TableRow>
                        </TableHeader>
                    </Table> */}
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead rowSpan={2} className="text-center align-middle">
                                    <span className="flex items-center justify-center">
                                        Nmr <ArrowUpDown className="ml-2 h-4 w-4" />
                                    </span>
                                </TableHead>
                                <TableHead rowSpan={2} className="text-center align-middle">
                                    <span className="flex items-center justify-center">
                                        Tahun <ArrowUpDown className="ml-2 h-4 w-4" />
                                    </span>
                                </TableHead>
                                <TableHead colSpan={4} className="text-center font-semibold">
                                    Nilai PT Asal
                                </TableHead>
                                <TableHead colSpan={4} className="text-center font-semibold">
                                    Konv Nilai PT Baru(Diakui) 1
                                </TableHead>
                                <TableHead rowSpan={2} className="text-center align-middle">
                                    <span className="flex items-center justify-center">
                                        Opsi <ArrowUpDown className="ml-2 h-4 w-4" />
                                    </span>
                                </TableHead>
                            </TableRow>
                            <TableRow>
                                <TableHead>
                                    <span className="flex items-center">
                                        Kode <ArrowUpDown className="ml-2 h-4 w-4" />
                                    </span>
                                </TableHead>
                                <TableHead>
                                    <span className="flex items-center">
                                        Matakuliah <ArrowUpDown className="ml-2 h-4 w-4" />
                                    </span>
                                </TableHead>
                                <TableHead>
                                    <span className="flex items-center">
                                        SKS <ArrowUpDown className="ml-2 h-4 w-4" />
                                    </span>
                                </TableHead>
                                <TableHead>
                                    <span className="flex items-center">
                                        Nilai <ArrowUpDown className="ml-2 h-4 w-4" />
                                    </span>
                                </TableHead>
                                <TableHead>
                                    <span className="flex items-center">
                                        Kode <ArrowUpDown className="ml-2 h-4 w-4" />
                                    </span>
                                </TableHead>
                                <TableHead>
                                    <span className="flex items-center">
                                        Matakuliah <ArrowUpDown className="ml-2 h-4 w-4" />
                                    </span>
                                </TableHead>
                                <TableHead>
                                    <span className="flex items-center">
                                        SKS <ArrowUpDown className="ml-2 h-4 w-4" />
                                    </span>
                                </TableHead>
                                <TableHead>
                                    <span className="flex items-center">
                                        Nilai <ArrowUpDown className="ml-2 h-4 w-4" />
                                    </span>
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            <TableRow>
                                <TableCell>1</TableCell>
                                <TableCell>20242</TableCell>
                                <TableCell>MKSQ</TableCell>
                                <TableCell>FAIS</TableCell>
                                <TableCell>4</TableCell>
                                <TableCell>4</TableCell>
                                <TableCell>KK06417</TableCell>
                                <TableCell>ALGORITMA DAN PEMROGRAMAN 1</TableCell>
                                <TableCell>0</TableCell>
                                <TableCell>A</TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            className="border-yellow-500 bg-yellow-400 text-black hover:bg-yellow-500"
                                        >
                                            <Edit className="h-4 w-4" />
                                        </Button>
                                        <Button variant="destructive" size="icon">
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>2</TableCell>
                                <TableCell>20241</TableCell>
                                <TableCell>MKSQ2</TableCell>
                                <TableCell>FAIS2</TableCell>
                                <TableCell>3</TableCell>
                                <TableCell>3</TableCell>
                                <TableCell>KK06418</TableCell>
                                <TableCell>STRUKTUR DATA</TableCell>
                                <TableCell>0</TableCell>
                                <TableCell>B</TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            className="border-yellow-500 bg-yellow-400 text-black hover:bg-yellow-500"
                                        >
                                            <Edit className="h-4 w-4" />
                                        </Button>
                                        <Button variant="destructive" size="icon">
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>3</TableCell>
                                <TableCell>20233</TableCell>
                                <TableCell>MKSQ3</TableCell>
                                <TableCell>FAIS3</TableCell>
                                <TableCell>2</TableCell>
                                <TableCell>2</TableCell>
                                <TableCell>KK06419</TableCell>
                                <TableCell>BASIS DATA</TableCell>
                                <TableCell>0</TableCell>
                                <TableCell>C</TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            className="border-yellow-500 bg-yellow-400 text-black hover:bg-yellow-500"
                                        >
                                            <Edit className="h-4 w-4" />
                                        </Button>
                                        <Button variant="destructive" size="icon">
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>4</TableCell>
                                <TableCell>20232</TableCell>
                                <TableCell>MKSQ4</TableCell>
                                <TableCell>FAIS4</TableCell>
                                <TableCell>3</TableCell>
                                <TableCell>3</TableCell>
                                <TableCell>KK06420</TableCell>
                                <TableCell>PEMROGRAMAN WEB</TableCell>
                                <TableCell>0</TableCell>
                                <TableCell>A</TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            className="border-yellow-500 bg-yellow-400 text-black hover:bg-yellow-500"
                                        >
                                            <Edit className="h-4 w-4" />
                                        </Button>
                                        <Button variant="destructive" size="icon">
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        </TableBody>
                        <TableFooter>
                            <TableRow>
                                <TableCell className="font-bold">Total</TableCell>
                                <TableCell colSpan={3}></TableCell>
                                <TableCell className="font-bold">{'1'}</TableCell>
                                <TableCell colSpan={3}></TableCell>
                                <TableCell className="font-bold">{'2'}</TableCell>
                                <TableCell></TableCell>
                            </TableRow>
                        </TableFooter>
                    </Table>
                </TableCard>
            </div>

            <AddModal open={open} onOpenChange={setOpen} />
        </div>
    );
};

export default NilaiTransfer;

NilaiTransfer.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
