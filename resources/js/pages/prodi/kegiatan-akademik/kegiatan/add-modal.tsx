import { Field } from '@/components/shared/field';
import { FilterSelectInput } from '@/components/shared/filter-select-input';
import { SingleDateField } from '@/components/shared/single-date-field';
import TextareaField from '@/components/shared/textarea-field';
import { ToggleField } from '@/components/shared/toggle-field';
import UploadField from '@/components/shared/upload-field';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { Fakultas } from '@/types/master-data/fakultas';
import { JenisAktivitas } from '@/types/prodi/kegiatan-akademik/jenis-aktivitas';
import { Errors, InputKegiatan, KegiatanResponse } from '@/types/prodi/kegiatan-akademik/kegiatan';
import { useForm, usePage } from '@inertiajs/react';
import { LoaderIcon } from 'lucide-react';
import { useEffect } from 'react';
import { toast } from 'sonner';

interface AddModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    type?: string;
    editing?: KegiatanResponse;
}

type DataProps = {
    setup_tahun_akademik: TahunAkademik[];
    setup_jenis_aktivitas: JenisAktivitas[];
    setup_fakultas: Fakultas[];
};

const AddModal = ({ open, onOpenChange, type, editing }: AddModalProps) => {
    const { setup_tahun_akademik, setup_jenis_aktivitas, setup_fakultas } = usePage<DataProps>().props;

    const {
        data,
        setData,
        post,
        put,
        reset,
        processing,
        errors: _errors,
    } = useForm<InputKegiatan>({
        tahun_akademik_id: '',
        jenis_aktivitas_id: '',
        kode_kegiatan: '',
        tanggal: '',
        file: null,
        file_2: null,
        nama: '',
        fakultas_id: '',
        materi: '',
        keterangan: '',
        pejabat: '',
        format_nomor: '',
        status: false,
    });

    useEffect(() => {
        if (type === 'edit' && editing) {
            setData({
                tahun_akademik_id: String(editing?.tahun_akademik_id),
                jenis_aktivitas_id: String(editing?.jenis_aktivitas_id),
                kode_kegiatan: editing.kode_kegiatan,
                tanggal: editing.tanggal,
                file: null, // File tidak diisi saat edit
                file_2: null, // File tidak diisi saat edit
                nama: editing.nama,
                fakultas_id: String(editing.fakultas.id),
                materi: editing.materi,
                keterangan: editing.keterangan,
                pejabat: editing.pejabat,
                format_nomor: editing.format_nomor,
                status: editing.status,
            });
        } else {
            reset();
        }
    }, [type, editing, setData, reset]);

    const error: Errors = _errors;

    const onHandleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const options = {
            onSuccess: () => {
                toast.success(type === 'edit' ? 'Kegiatan berhasil diperbarui' : 'Kegiatan berhasil ditambahkan');
                reset();
                onOpenChange(false);
            },
            onError: (errors: Errors) => {
                toast.error('Terjadi kesalahan saat menyimpan kegiatan', {
                    description: errors[Object.keys(errors)[0]],
                });
            },
            preserveScroll: true,
        };
        // return
        if (type === 'edit') {
            put(route('prodi.kegiatan-akademik.kegiatan.update', editing?.id), options);
        } else {
            post(route('prodi.kegiatan-akademik.kegiatan.store'), options);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange} modal={false}>
            <DialogContent className="md:max-w-3xl">
                <DialogHeader>
                    <DialogTitle>Tambah Kegiatan Mahasiswa</DialogTitle>
                </DialogHeader>
                <form onSubmit={onHandleSubmit}>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <FilterSelectInput
                            label="Tahun Akademik"
                            name="tahun_akademik_id"
                            placeholder="Pilih tahun akademik"
                            options={setup_tahun_akademik.map((tahun) => ({
                                value: tahun.id.toString(),
                                label: `${tahun.nama_tahun_akademik}`,
                            }))}
                            onChange={(value) => setData('tahun_akademik_id', value)}
                            value={data.tahun_akademik_id}
                        />
                        <FilterSelectInput
                            label="Jenis Aktivitas"
                            name="jenis_aktivitas_id"
                            placeholder="Pilih jenis aktivitas"
                            options={setup_jenis_aktivitas.map((jenis) => ({
                                value: jenis.id.toString(),
                                label: jenis.nama,
                            }))}
                            onChange={(value) => setData('jenis_aktivitas_id', value)}
                            value={data.jenis_aktivitas_id}
                        />
                        <Field
                            label="Kode Kegiatan"
                            name="kode_kegiatan"
                            type="text"
                            placeholder="Masukkan kode kegiatan"
                            value={data.kode_kegiatan}
                            setValue={(value) => setData('kode_kegiatan', value)}
                            error={error.kode_kegiatan}
                        />
                        <SingleDateField
                            label="Tanggal Pelaksanaan"
                            name="tanggal"
                            value={data.tanggal}
                            setValue={(value) => setData('tanggal', value)}
                            error={error.tanggal}
                        />
                        <UploadField
                            label="File Sertifikat"
                            name="file"
                            onChange={(e) => setData('file', e.target.files ? e.target.files[0] : null)}
                            error={error.file}
                        />
                        <UploadField
                            label="File Background Sertifikat"
                            name="file_2"
                            onChange={(e) => setData('file_2', e.target.files ? e.target.files[0] : null)}
                            error={error.file_2}
                        />
                        <Field
                            label="Nama Kegiatan"
                            name="nama"
                            type="text"
                            placeholder="Masukkan nama kegiatan"
                            value={data.nama}
                            setValue={(value) => setData('nama', value)}
                            error={error.nama}
                        />
                        <FilterSelectInput
                            label="Fakultas"
                            name="fakultas_id"
                            placeholder="Pilih fakultas"
                            options={setup_fakultas.map((fakultas) => ({
                                value: fakultas.id.toString(),
                                label: `${fakultas.kode_fakultas} - ${fakultas.nama_fakultas}`,
                            }))}
                            onChange={(value) => setData('fakultas_id', value)}
                            value={data.fakultas_id}
                        />
                        <TextareaField
                            label="Isi Materi"
                            name="materi"
                            placeholder="Masukkan isi materi"
                            value={data.materi}
                            setValue={(value) => setData('materi', value)}
                            error={error.materi}
                        />
                        <TextareaField
                            label="Keterangan"
                            name="keterangan"
                            placeholder="Masukkan keterangan"
                            value={data.keterangan}
                            setValue={(value) => setData('keterangan', value)}
                            error={error.keterangan}
                        />
                        <Field
                            label="Pejabat"
                            name="pejabat"
                            type="text"
                            placeholder="Masukkan nama pejabat"
                            value={data.pejabat}
                            setValue={(value) => setData('pejabat', value)}
                            error={error.pejabat}
                        />
                        <Field
                            label="Format Nomor"
                            name="format_nomor"
                            type="text"
                            placeholder="Masukkan format nomor"
                            value={data.format_nomor}
                            setValue={(value) => setData('format_nomor', value)}
                            error={error.format_nomor}
                        />
                        <ToggleField
                            label="Status"
                            name="status"
                            checked={data.status}
                            onChange={(checked) => setData('status', checked)}
                            error={error.status}
                        />
                    </div>
                    <div className="mt-4 flex justify-end">
                        <Button variant="primary" type="submit">
                            {processing && <LoaderIcon size={16} />}
                            {type === 'edit' ? 'Perbarui' : 'Simpan'}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default AddModal;
