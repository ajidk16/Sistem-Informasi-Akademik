import { ActionButton } from '@/components/action-button';
import { Header } from '@/components/header';
import { statusBadge } from '@/components/shared/status-badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Table, TableBody, TableCard, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { BiayaPotonganMahasiswa, DetailBipotMahasiswa } from '@/types/master-data/biaya/biaya-potongan-mahasiswa';
import { Head, router } from '@inertiajs/react';
import { ArrowLeft, CheckCircle2, Copy, PlusCircle, Printer, X } from 'lucide-react';
import React, { useState } from 'react';
import BipotDialog from './bipot-dialog';
import TahunLainDialog from './tahun-lain-dialog';

type EditNamaMasterProps = {
    bipot_m_detail: BiayaPotonganMahasiswa;
    detail_bipot: {
        data: DetailBipotMahasiswa[];
    };
};

const TrueFalse = ({ value }: { value: boolean }) => {
    return (
        <div className="flex justify-center space-x-2">{value ? <CheckCircle2 className="text-green-500" /> : <X className="text-red-600" />}</div>
    );
};

const EditNamaMaster = ({ bipot_m_detail, detail_bipot }: EditNamaMasterProps) => {
    const [modal, setModal] = useState({
        bipot: false,
        tahun_lain: false,
        prodi_lain: false,
    });

    console.log('bipot_m_detail', detail_bipot.data);

    const [editing, setEditing] = useState<DetailBipotMahasiswa>();
    const [type, setType] = useState('');

    const handleUpdateBipot = (bipot: DetailBipotMahasiswa) => {
        setEditing(bipot);
        setType('edit');
        setModal({ ...modal, bipot: true });

        document.body.style.pointerEvents = '';
    };

    const handleClose = () => {
        setModal({ ...modal, bipot: false });
        setEditing(undefined);
        setType('');
    };

    return (
        <div>
            <Head title="Biaya & Potongan Mahasiswa" />
            <Header title="Detail Biaya & Potongan Mahasiswa" subtitle="Halaman ini digunakan untuk mengelola data biaya & potongan mahasiswa.">
                <Button
                    variant="outline"
                    onClick={() =>
                        router.get(route('master-data.biaya-potongan.mahasiswa.index'), {
                            prodi_id: bipot_m_detail.prodi_id,
                            program_id: bipot_m_detail.program_id,
                        })
                    }
                >
                    <ArrowLeft size={15} /> Kembali
                </Button>
            </Header>

            <div className="p-4">
                <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-start">
                    <Button variant="outline" onClick={() => setModal({ ...modal, bipot: true })}>
                        <PlusCircle size={16} /> <span>Tambah Bipot</span>
                    </Button>
                    <Button variant="outline" onClick={() => setModal({ ...modal, tahun_lain: true })}>
                        <Copy size={16} /> <span>Salin Dari Tahun Lain</span>
                    </Button>

                    <Button variant="outline" onClick={() => setModal({ ...modal, prodi_lain: true })}>
                        <Copy size={16} /> <span>Salin Dari Prodi Lain</span>
                    </Button>
                    <Button variant="outline">
                        <Printer size={16} /> <span>Cetak</span>
                    </Button>
                </div>
            </div>
            <div className="p-4">
                <TableCard>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>#</TableHead>
                                <TableHead>Nama</TableHead>
                                <TableHead>Besar | Jumlah</TableHead>
                                <TableHead>Oto? | Scr?</TableHead>
                                <TableHead>Mulai Berapa/Sesi x</TableHead>
                                <TableHead>Status Awal | Mahasiswa</TableHead>
                                <TableHead>Grade USM | Kelompok</TableHead>
                                <TableHead>Grade IPK</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {detail_bipot?.data.length > 0 ? (
                                detail_bipot.data.map((bipot, index) => {
                                    const grade_usm = bipot?.grade_nilai_id?.split(',').length > 0 ? true : false;
                                    const kelompok = bipot?.status_kelompok_id?.split(',').length > 0 ? true : false;
                                    const status_awal = bipot?.status_awal_id?.split(',').length > 0 ? true : false;
                                    const status_mahasiswa = bipot?.status_mahasiswa_id?.split(',').length > 0 ? true : false;

                                    return (
                                        <TableRow key={`apasih-${index}`}>
                                            <TableCell>{index + 1}</TableCell>
                                            <TableCell>{bipot.tambahan_nama || 'Tidak ada nama tambahan'}</TableCell>
                                            <TableCell>
                                                <div>{`${bipot.jumlah} x ${bipot.nominal} = ${Number(bipot.jumlah) * Number(bipot.nominal)}`}</div>
                                                <Separator />
                                                <div>Awal Sesi</div>
                                            </TableCell>
                                            <TableCell>
                                                <TrueFalse value={bipot.otomatis ? true : false} />
                                                <Separator />
                                                <TrueFalse value={bipot.script} />
                                            </TableCell>
                                            <TableCell className="flex flex-col items-end justify-end">
                                                <div>{Number(bipot.mulai_sesi) > 0 ? bipot.mulai_sesi : '∞'}</div>
                                                <Separator />
                                                <div>
                                                    {Number(bipot.per_sesi) > 0 ? bipot.per_sesi : '∞'} x/{' '}
                                                    {Number(bipot.mulai_sesi) > 0 ? bipot.mulai_sesi : '∞'}
                                                </div>
                                                Sesi
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex flex-row gap-2">
                                                    <TrueFalse value={status_awal} /> {bipot.status_awal_id}
                                                </div>
                                                <Separator />
                                                <div className="flex flex-row gap-2">
                                                    <TrueFalse value={status_mahasiswa} /> {bipot.status_mahasiswa_id}
                                                </div>
                                            </TableCell>
                                            <TableCell className="flex flex-col items-start gap-2">
                                                <div className="flex flex-row gap-2">
                                                    <TrueFalse value={grade_usm} /> {bipot.grade_nilai_id}
                                                </div>
                                                <Separator />
                                                <div className="flex flex-row gap-2">
                                                    <TrueFalse value={kelompok} /> {bipot.status_kelompok_id}
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <TrueFalse value={bipot.grade_ipk} />
                                            </TableCell>
                                            <TableCell>{statusBadge(bipot?.status, 'Aktif', 'Tidak Aktif')}</TableCell>
                                            <TableCell className="flex gap-2">
                                                <ActionButton
                                                    permissionPrefix="master-data.biaya.mahasiswa"
                                                    isModal={true}
                                                    actionEdit={() => handleUpdateBipot(bipot)}
                                                />
                                            </TableCell>
                                        </TableRow>
                                    );
                                })
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={10} className="text-center">
                                        Tidak ada data biaya potongan mahasiswa.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableCard>
            </div>
            <BipotDialog open={modal.bipot} onOpenChange={handleClose} editing={editing} type={type} />
            <TahunLainDialog open={modal.tahun_lain} onOpenChange={(open) => setModal({ ...modal, tahun_lain: open })} />
        </div>
    );
};

export default EditNamaMaster;

EditNamaMaster.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
