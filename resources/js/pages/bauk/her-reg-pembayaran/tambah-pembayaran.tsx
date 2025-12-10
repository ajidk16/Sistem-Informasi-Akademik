import { Header } from '@/components/header';
import { ComboboxField } from '@/components/shared/combobox-field';
import { Field } from '@/components/shared/field';
import { InfoItem } from '@/components/shared/info-item';
import { SingleDateField } from '@/components/shared/single-date-field';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCard, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { TrxBipotMahasiswa } from '@/types/mahasiswa/mahasiswa';
import { formatRupiahWithPrefix } from '@/utils';
import { Head, router, usePage } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Errors } from 'node_modules/@inertiajs/core/types/types';
import React, { Fragment, useState } from 'react';
import { toast } from 'sonner';
import { TypeData } from '.';

const options = {
    preserveScroll: true,
    onSuccess: () => {
        toast.success('Data berhasil disimpan');
    },
    onError: (errors: Errors) => {
        toast.error('Terjadi kesalahan saat menyimpan kegiatan', {
            description: errors[Object.keys(errors)[0]],
        });
    },
};

export const metodePembayaran = [
    {
        value: 'transfer',
        label: 'Transfer',
    },
    {
        value: 'tunai',
        label: 'Tunai',
    },
    {
        value: 'debit',
        label: 'Debit',
    },
    {
        value: 'kredit',
        label: 'Kredit',
    },
    {
        value: 'cash',
        label: 'Cash',
    },
];

const TambahPembayaran = () => {
    const { rekening, mahasiswa, trx_bipot_mahasiswa } = usePage<TypeData>().props;

    const [bipotMahasiswa, setBipotMahasiswa] = useState<TrxBipotMahasiswa[]>(
        trx_bipot_mahasiswa.map((item) => ({ ...item, dibayar: item.dibayar || 0 })),
    );

    const [filter, setFilter] = useState({
        rekening: '',
        metode: '',
        tanggal: '',
        noBukti: '',
        dariBank: '',
        keterangan: '',
    });

    const handleBayarChange = (value: string, item: TrxBipotMahasiswa) => {
        const updatedBipot = { ...item, dibayar: Number(value) };

        // Ensure dibayar doesn't exceed the remaining amount (sisa pembayaran)
        const sisaPembayaran = item.jumlah * item.nominal - (item.bayar ?? 0);
        const dibayarValue = Math.min(Number(value), sisaPembayaran);
        updatedBipot.dibayar = Math.max(0, dibayarValue);

        setBipotMahasiswa((prev) => prev.map((i) => (i.id === item.id ? updatedBipot : i)));
    };

    const handleSubmit = () => {
        // Handle form submission
        // console.log('update filter', filter);
        // return

        setBipotMahasiswa((prev) =>
            prev.map((item) => ({
                ...item,
                bayar: item.dibayar > 0 ? (item.bayar || 0) + item.dibayar : item.bayar,
                dibayar: 0,
            })),
        );

        router.post(
            route('bauk.her-reg-pembayaran.update-pembayaran'),
            {
                filter: filter,
                data: JSON.stringify(bipotMahasiswa),
            },
            options,
        );
    };

    return (
        <div>
            <Head title="Tambah Pembayaran" />
            <Header title="Tambah Pembayaran">
                <Button variant="outline" onClick={() => history.back()}>
                    <ArrowLeft size={16} />
                    Kembali
                </Button>
            </Header>
            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Filter Pembayaran</CardTitle>
                </CardHeader>
                <CardContent>
                    <h3 className="text-sm font-semibold">Dibayar Oleh {`${mahasiswa?.biodata?.nama} ${mahasiswa?.nim}`} </h3>
                    <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                        <ComboboxField
                            label="Ke Rekening"
                            placeholder="Pilih Rekening"
                            value={filter.rekening}
                            onChange={(value) => setFilter({ ...filter, rekening: value })}
                            options={rekening.map((rek) => ({
                                value: rek.id.toString(),
                                label: `${rek.bank} - ${rek.nama_rekening} - ${rek.nomor_rekening}`,
                            }))}
                        />
                        <ComboboxField
                            label="Metode Pembayaran"
                            placeholder="Pilih Metode Pembayaran"
                            value={filter.metode}
                            onChange={(value) => setFilter({ ...filter, metode: value })}
                            options={metodePembayaran.map((item) => ({
                                value: item.value,
                                label: item.label,
                            }))}
                        />
                        <SingleDateField
                            label="Tanggal Setor (sesuai dg BANK)"
                            value={filter.tanggal}
                            name="tanggal_setor"
                            setValue={(value) => setFilter({ ...filter, tanggal: value })}
                        />
                        <Field
                            label="No. Bukti Setor"
                            name="no_bukti_setor"
                            value={filter.noBukti}
                            setValue={(value) => setFilter({ ...filter, noBukti: value })}
                        />
                        <Field
                            label="dibayar dari bank"
                            name="dibayar_dari_bank"
                            value={filter.dariBank}
                            setValue={(value) => setFilter({ ...filter, dariBank: value })}
                        />
                        <Field
                            label="Keterangan"
                            name="keterangan"
                            value={filter.keterangan}
                            setValue={(value) => setFilter({ ...filter, keterangan: value })}
                        />
                    </div>

                    <TableCard className="mt-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>#</TableHead>
                                    <TableHead>
                                        <InfoItem value="Nama biaya" subvalue="saat" />
                                    </TableHead>
                                    <TableHead>Jumlah x Besar</TableHead>
                                    <TableHead>Total</TableHead>
                                    <TableHead>Sudah dibayar</TableHead>
                                    <TableHead>Sisa Pembayaran</TableHead>
                                    <TableHead>Dibayarkan</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {bipotMahasiswa?.length > 0 ? (
                                    bipotMahasiswa?.map((item, idx) => (
                                        <Fragment key={`uts-${idx}`}>
                                            <TableRow className="cursor-pointer hover:bg-muted/50">
                                                <TableCell>
                                                    <div className="flex items-center gap-1.5">{idx + 1}</div>
                                                </TableCell>
                                                <TableCell>{item?.bipot?.nama}</TableCell>
                                                <TableCell>{`${item?.jumlah} x ${item?.nominal}`}</TableCell>
                                                <TableCell>{formatRupiahWithPrefix(item?.jumlah * item?.nominal)}</TableCell>
                                                <TableCell>{formatRupiahWithPrefix(item?.bayar ?? 0)}</TableCell>
                                                <TableCell>{formatRupiahWithPrefix(item?.jumlah * item?.nominal - (item?.bayar ?? 0))}</TableCell>
                                                <TableCell>
                                                    <Input
                                                        type="number"
                                                        value={item?.dibayar}
                                                        onChange={(e) => handleBayarChange(e.target.value, item)}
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
                    <div className="mt-4 flex justify-end gap-2">
                        <Button variant="outline" onClick={() => history.back()}>
                            Batal
                        </Button>
                        <Button onClick={handleSubmit}>Simpan</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default TambahPembayaran;

TambahPembayaran.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
