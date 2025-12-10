import { Header } from '@/components/header';
import { ComboboxField } from '@/components/shared/combobox-field';
import { Field } from '@/components/shared/field';
import { ToggleField } from '@/components/shared/toggle-field';
import UploadField from '@/components/shared/upload-field';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import TiptapEditor from '@/components/ui/tiptap-editor';
import AppLayout from '@/layouts/app-layout';
import { Errors } from '@/types/prodi/kegiatan-akademik/kegiatan';
import { Head, useForm } from '@inertiajs/react';
import { DialogTitle } from '@radix-ui/react-dialog';
import { IconQuestionMark } from '@tabler/icons-react';
import { ArrowLeft } from 'lucide-react';
import React, { Fragment, useState } from 'react';

const Create = () => {
    const [showQueryModal, setShowQueryModal] = useState(false);

    const {
        data,
        setData,
        errors: _errors,
    } = useForm({
        klasifikasi_surat: '',
        jenis_surat: '',
        fakultas_id: '',
        prodi_id: '',
        format: '',
        nama: '',
        dosen_id: '',
        posisi_qr_atas: '',
        posisi_qr_kiri: '',
        content: '',
        materi_surat: '',
        keterangan: '',
        file: null as File | null,
        status: false as boolean,
    });
    const errors = _errors as Errors;

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        // Handle form submission
    };

    return (
        <Fragment>
            <Head title="Tambah Format Surat" />
            <Header title="Tambah Format Surat">
                <Button variant="outline" onClick={() => history.back()}>
                    <ArrowLeft size={16} /> Kembali
                </Button>
            </Header>
            <Card className="m-4">
                <CardContent>
                    <form onClick={handleSubmit}>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <ComboboxField
                                label="Klasifikasi Surat"
                                placeholder="Pilih klasifikasi surat"
                                value={data.klasifikasi_surat}
                                onChange={(value) => setData('klasifikasi_surat', value)}
                                options={[]}
                                error={errors.klasifikasi_surat}
                            />
                            <ComboboxField
                                label="Jenis Surat"
                                placeholder="Pilih jenis surat"
                                value={data.jenis_surat}
                                onChange={(value) => setData('jenis_surat', value)}
                                options={[]}
                                error={errors.jenis_surat}
                            />
                            <ComboboxField
                                label="Fakultas"
                                placeholder="Pilih fakultas"
                                value={data.fakultas_id}
                                onChange={(value) => setData('fakultas_id', value)}
                                options={[]}
                                error={errors.fakultas_id}
                            />
                            <ComboboxField
                                label="Program Studi"
                                placeholder="Pilih program studi"
                                value={data.prodi_id}
                                onChange={(value) => setData('prodi_id', value)}
                                options={[]}
                                error={errors.prodi_id}
                            />
                            <Field
                                label="Format"
                                placeholder="Masukkan format surat"
                                value={data.format}
                                setValue={(value) => setData('format', value)}
                                error={errors.format}
                            />
                            <Field
                                label="Nama Surat"
                                placeholder="Masukkan nama surat"
                                value={data.nama}
                                setValue={(value) => setData('nama', value)}
                                error={errors.nama}
                            />
                            <ComboboxField
                                label="Verifikator"
                                placeholder="Pilih dosen"
                                value={data.dosen_id}
                                onChange={(value) => setData('dosen_id', value)}
                                options={[]}
                                error={errors.dosen_id}
                            />
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <Field
                                    label="Posisi QR Atas"
                                    placeholder="Masukkan posisi dalam pixel"
                                    value={data.posisi_qr_atas}
                                    setValue={(value) => setData('posisi_qr_atas', value)}
                                    error={errors.posisi_qr_atas}
                                />
                                <Field
                                    label="Posisi QR Kiri"
                                    placeholder="Masukkan posisi dalam pixel"
                                    value={data.posisi_qr_kiri}
                                    setValue={(value) => setData('posisi_qr_kiri', value)}
                                    error={errors.posisi_qr_kiri}
                                />
                            </div>
                            <div>
                                <div className="mb-1 flex items-center">
                                    <Label>Query/Script</Label>
                                    <Button size="icon" variant="outline" className="ml-2" onClick={() => setShowQueryModal(true)}>
                                        <IconQuestionMark size={16} />
                                    </Button>
                                </div>
                                <TiptapEditor
                                    content={data.content}
                                    onChange={(content) => setData('content', content)}
                                    // placeholder="Masukkan template surat dengan format HTML..."
                                    className="min-h-[300px]"
                                />
                            </div>
                            <div>
                                <div className="mb-2">
                                    <Label>Materi Surat</Label>
                                </div>
                                <TiptapEditor
                                    content={data.materi_surat}
                                    onChange={(content) => setData('materi_surat', content)}
                                    // placeholder="Masukkan materi surat dengan format HTML..."
                                    className="min-h-[300px]"
                                />
                            </div>
                            <Field
                                label="Keterangan"
                                placeholder="Masukkan keterangan"
                                value={data.keterangan}
                                setValue={(value) => setData('keterangan', value)}
                                error={errors.keterangan}
                            />
                            <UploadField
                                label="File Sertifikat"
                                name="file"
                                onChange={(e) => setData('file', e.target.files ? e.target.files[0] : null)}
                                error={errors.file}
                            />
                            <ToggleField
                                label="Status"
                                name="status"
                                checked={data.status}
                                onChange={(checked) => setData('status', checked)}
                                error={errors.status}
                            />
                        </div>
                        <div className="mt-4 flex justify-start space-x-2">
                            <Button type="reset" variant="outline" onClick={() => history.back()}>
                                Batal
                            </Button>
                            <Button type="submit">Simpan</Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
            <Dialog open={showQueryModal} onOpenChange={setShowQueryModal}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle className='font-medium'>Panduan Query/Script</DialogTitle>
                        <DialogDescription className='text-sm text-gray-800'>Gunakan variable berikut untuk membuat template surat dinamis</DialogDescription>
                    </DialogHeader>
                    <ScrollArea className="max-h-[80vh] overflow-y-auto">
                        <div className="space-y-4">
                            <div>
                                <h4 className="mb-2 text-sm font-medium">Variable Master:</h4>
                                <div className="rounded-md bg-gray-50 p-3">
                                    <code className="text-xs text-gray-800">
                                        [NOMOR], [KOTA], [TANGGAL], [KEPADA], [JABATAN], [INSTANSI], [ALAMAT_INSTANSI], [KOTA_INSTANSI]
                                    </code>
                                </div>
                            </div>

                            <div>
                                <h4 className="mb-2 text-sm font-medium">Maksimal Array DATA_i:</h4>
                                <div className="rounded-md bg-gray-50 p-3">
                                    <code className="text-xs text-gray-800">Maksimal array DATA_i adalah 10</code>
                                </div>
                            </div>

                            <div>
                                <h4 className="mb-2 text-sm font-medium">Format Query:</h4>
                                <div className="rounded-md bg-gray-50 p-3">
                                    <code className="text-xs text-gray-800">Pastikan as DATA_i query sama dengan [DATA_i] pada template surat</code>
                                </div>
                            </div>

                            <div>
                                <h4 className="mb-2 text-sm font-medium">Contoh:</h4>
                                <div className="rounded-md bg-blue-50 p-3">
                                    <code className="text-xs text-blue-800">
                                        SELECT m.MhswID as DATA_1, m.Nama as DATA_2, p.Nama as DATA_3, p.ProdID as DATA_4, t.Judul as DATA_5 from mhsw
                                        m INNER JOIN skripsi s ON sj.IDDATA = m.MhswID INNER JOIN prodi p ON p.ProdID = m.ProdID INNER JOIN ta t ON
                                        t.MhswID = m.MhswID WHERE sj.SuratAjuanID = '[KEY]'
                                    </code>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 flex justify-end">
                            <Button onClick={() => setShowQueryModal(false)}>Tutup</Button>
                        </div>
                    </ScrollArea>
                </DialogContent>
            </Dialog>
        </Fragment>
    );
};

export default Create;

Create.layout = (page: React.ReactNode) => <AppLayout children={page} />;
