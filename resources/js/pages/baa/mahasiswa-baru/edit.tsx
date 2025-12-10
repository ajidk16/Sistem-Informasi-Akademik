import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { formatCurrencyInput } from '@/utils';
import { ArrowLeft, ChevronUp, X } from 'lucide-react';
import { Head, Link } from '@inertiajs/react';
import React, { useState } from 'react';
import { Fragment } from 'react/jsx-runtime';
import AktifkanModal from './aktifkan-modal';
import { PmbFormulir } from '@/types/pmb/formulir-pmb';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { Kurikulum } from '@/types/master-data/matakuliah/kurikulum';

type BipotItem = {
    id: number;
    keterangan: string;
    jumlah: number;
    besar: number;
    total: number;
    dibayar: number;
    catatan: string;
};

// Tipe data untuk item pembayaran
type PaymentItem = {
    id: number;
    tanggal: string;
    noBukti: string;
    besarPembayaran: number;
    catatan: string;
};
interface IndexProps {
    pmb : PmbFormulir;
    tahun_akademik: TahunAkademik;
    kurikulum: Kurikulum;
}

const bipotItems: Array<BipotItem> = [];
const paymentItems: Array<PaymentItem> = [];

const EditMahasiswa = ({pmb,tahun_akademik,kurikulum} :IndexProps) => {

    const student = {
        nomorPmb:pmb.nopmb,
        nama: pmb.nama,
        program: pmb.program.nama,
        programCode: pmb.program.kode,
        status: pmb.status_awal.nama,
        statusCode: pmb.status_awal.kode,
        programStudi: pmb.prodi.nama_prodi,
        programStudiCode: pmb.prodi.kode_prodi,
        asalSekolah: pmb.status_awal.nama,
        gradeNilai: 0,
        gradePmb: 'E',
        prestasi: '',
        totalBiaya: 0,
        totalBayar: 0,
        kekurangan: 0,
    };

    const maba = [
        [
            { label: 'Nomer PMB:', value: student.nomorPmb },
            { label: 'Nama Cama:', value: student.nama },
        ],
        [
            {
                label: 'Program:',
                value: (
                    <>
                        {student.program} <span className="text-sm text-muted-foreground">({student.programCode})</span>
                    </>
                ),
            },
            {
                label: 'Status:',
                value: (
                    <>
                        {student.status} <span className="text-sm text-muted-foreground">({student.statusCode})</span>
                    </>
                ),
            },
        ],
        [
            {
                label: 'Program Studi:',
                value: (
                    <>
                        {student.programStudi} <span className="text-sm text-muted-foreground">({student.programStudiCode})</span>
                    </>
                ),
            },
            { label: 'Asal Sekolah:', value: student.asalSekolah },
        ],
        [
            {
                label: 'GradeNilai:',
                value: (
                    <>
                        {student.gradeNilai} <span className="text-sm text-muted-foreground">(Grade PMB: {student.gradePmb})</span>
                    </>
                ),
            },
            { label: 'Prestasi:', value: student.prestasi || '-' },
        ],
    ];

    const [modal, setModal] = useState(false);
    const totalBiaya = bipotItems.reduce((sum, item) => sum + item.total, 0);
    const totalDibayar = bipotItems.reduce((sum, item) => sum + item.dibayar, 0);
    const sisa = totalBiaya - totalDibayar;

    return (
        <div>
            <Head title="Mahasiswa Baru" />
            <Header title="Proses Mahasiswa Baru" subtitle=" Mahasiswa Baru yang belum terdaftar">
                <Link href={route('baa.mahasiswa-baru.index')} className="inline-flex items-center gap-2 rounded-md border bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground hover:bg-secondary/80">
                    <ArrowLeft className="size-4"/> <span className="hidden sm:inline-flex">Kembali</span>
                </Link>
            </Header>
            <Card className="m-4 p-4 shadow-md">
                {/* <CardHeader>
                    <CardTitle>Data Calon Mahasiswa</CardTitle>
                </CardHeader> */}
                <h1 className="font-bold">Data Calon Mahasiswa</h1>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <Table>
                            <TableBody>
                                {maba.map((row, idx) => (
                                    <TableRow key={idx}>
                                        {row.map((col, colIdx) => (
                                            <Fragment key={colIdx}>
                                                <TableCell className="w-1/4 font-medium text-muted-foreground">{col.label}</TableCell>
                                                <TableCell className="w-1/4 font-semibold">{col.value}</TableCell>
                                            </Fragment>
                                        ))}
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>

                    <div className="border-t text-center">
                        <div className="grid grid-cols-3 divide-x">
                            <div className="p-2 font-medium text-muted-foreground">Total Biaya</div>
                            <div className="p-2 font-medium text-muted-foreground">Total Bayar</div>
                            <div className="p-2 font-medium text-muted-foreground">Kekurangan</div>
                        </div>
                        <div className="grid grid-cols-3 divide-x border-t">
                            <div className="p-4 text-lg font-bold">{student.totalBiaya}</div>
                            <div className="p-4 text-lg font-bold">{student.totalBayar}</div>
                            <div className="p-4 text-lg font-bold">{student.kekurangan}</div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="my-4">
                <p className="mb-1 text-center text-sm">Aplikan ini belum terdaftar menjadi mahasiswa lakukan proses di bawah ini</p>
                <div className="mx-6 flex items-center justify-center gap-4 px-4">
                    <Button onClick={() => setModal(true)}>Aktifkan Bipot Mahasiswa</Button>
                    <Link href={route('baa.mahasiswa-baru.index')} className="inline-flex items-center gap-2 rounded-md border bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground hover:bg-secondary/80">
                        <ArrowLeft className="size-4"/> <span className="hidden sm:inline-flex">Kembali</span>
                    </Link>

                </div>
            </div>

            {/* Bagian Daftar Biaya & Potongan */}
            <Card className="mx-4 shadow-md">
                <CardHeader>
                    <CardTitle>Daftar Biaya & Potongan (BIPOT)</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="overflow-x-auto p-4">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-12">#</TableHead>
                                    <TableHead>Keterangan</TableHead>
                                    <TableHead className="text-right">Jumlah × Besar</TableHead>
                                    <TableHead className="text-right">Total</TableHead>
                                    <TableHead className="text-right">Dibayar</TableHead>
                                    <TableHead>Catatan</TableHead>
                                    <TableHead className="w-12 text-center">
                                        <X className="mx-auto h-4 w-4" />
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {bipotItems.length > 0 ? (
                                    bipotItems.map((item, index) => (
                                        <TableRow key={item.id}>
                                            <TableCell>{index + 1}</TableCell>
                                            <TableCell>{item.keterangan}</TableCell>
                                            <TableCell className="text-right">{`${item.jumlah} × ${formatCurrencyInput(String(item.besar))}`}</TableCell>
                                            <TableCell className="text-right">{formatCurrencyInput(String(item.total))}</TableCell>
                                            <TableCell className="text-right">{formatCurrencyInput(String(item.dibayar))}</TableCell>
                                            <TableCell>{item.catatan}</TableCell>
                                            <TableCell className="text-center">
                                                <Button variant="ghost" size="icon">
                                                    <X className="h-4 w-4" />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                                            Tidak ada data biaya.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                            <TableFooter>
                                <TableRow>
                                    <TableCell colSpan={3} className="text-right font-bold">
                                        Total:
                                    </TableCell>
                                    <TableCell className="text-right font-bold">{formatCurrencyInput(String(totalBiaya))}</TableCell>
                                    <TableCell className="text-right font-bold">{formatCurrencyInput(String(totalDibayar))}</TableCell>
                                    <TableCell colSpan={2} className="text-left font-bold">
                                        Sisa: {formatCurrencyInput(String(sisa))}
                                    </TableCell>
                                </TableRow>
                            </TableFooter>
                        </Table>
                    </div>
                </CardContent>
            </Card>

            {/* Bagian Daftar Pembayaran */}
            <Card className="mx-4 mt-6 shadow-md">
                <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>Daftar Pembayaran</CardTitle>
                    <Button variant="ghost" size="icon">
                        <ChevronUp className="h-5 w-5" />
                    </Button>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="overflow-x-auto p-4">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-12">#</TableHead>
                                    <TableHead>Tanggal</TableHead>
                                    <TableHead>No. Bukti</TableHead>
                                    <TableHead className="text-right">Besar Pembayaran</TableHead>
                                    <TableHead>Catatan</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {paymentItems.length > 0 ? (
                                    paymentItems.map((item, index) => (
                                        <TableRow key={item.id}>
                                            <TableCell>{index + 1}</TableCell>
                                            <TableCell>{item.tanggal}</TableCell>
                                            <TableCell>{item.noBukti}</TableCell>
                                            <TableCell className="text-right">{formatCurrencyInput(String(item.besarPembayaran))}</TableCell>
                                            <TableCell>{item.catatan}</TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                                            Tidak ada riwayat pembayaran.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
            <AktifkanModal open={modal} pmb={pmb} tahun_akademik={tahun_akademik} kurikulum={kurikulum} onOpenChange={setModal} />
        </div>
    );
};

export default EditMahasiswa;

EditMahasiswa.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
