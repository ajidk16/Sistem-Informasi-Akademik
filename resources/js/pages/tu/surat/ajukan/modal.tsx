import { AsyncComboboxField } from '@/components/shared/async-combobox-field';
import { ComboboxField } from '@/components/shared/combobox-field';
import { Field } from '@/components/shared/field';
import { SingleDateField } from '@/components/shared/single-date-field';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Errors } from '@/types/prodi/kegiatan-akademik/kegiatan';
import { useForm } from '@inertiajs/react';
import { LoaderIcon } from 'lucide-react';
import { useEffect } from 'react';
import { toast } from 'sonner';
import { useModalStore } from './store';

const Modal = () => {
    // const { biaya_studi_id } = usePage<DataProps>().props;

    const { isOpen, modalData, modalType, closeModal } = useModalStore();

    const {
        data,
        setData,
        post,
        reset,
        processing,
        errors: _errors,
    } = useForm({
        klasifikasi_id: '',
        tahun_id: '',
        mahasiswa_id: '',
        kota: '',
        tanggal: '',
        kepada: '0',
        instansi: '',
        jabatan: '',
        alamat: '',
    });

    useEffect(() => {
        if (modalType === 'create-ajukan' && modalData) {
            // setData('kota', modalData.kota.toString());
            // setData('klasifikasi_id', modalData.id.toString());
            // setData('tahun_id', modalData.tahun_id.toString());
            // setData('tanggal', modalData.biodata.tanggal ?? '');
            // setData('kepada', modalData.biodata.kepada ?? '0');
            // setData('instansi', modalData.biodata_rekening?.instansi ?? '');
            // setData('jabatan', modalData.biodata_rekening?.jabatan ?? '');
            // setData('alamat', modalData.biodata_rekening?.alamat ?? '');
        }
    }, [modalData, modalType, setData]);

    const error: Errors = _errors;

    const onHandleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const options = {
            onSuccess: () => {
                toast.success(modalType === 'create-ajukan' ? 'Kegiatan berhasil diperbarui' : 'Kegiatan berhasil ditambahkan');
                reset();
                handleClose();
            },
            onError: (errors: Errors) => {
                toast.error('Terjadi kesalahan saat menyimpan kegiatan', {
                    description: errors[Object.keys(errors)[0]],
                });
            },
            preserveScroll: true,
        };

        // return
        if (modalType === 'create-ajukan') {
            post(route('prodi.beasiswa.store'), options);
        }
    };

    const handleClose = () => {
        closeModal();
    };

    return (
        <Dialog open={modalType === 'create-ajukan' && isOpen} onOpenChange={handleClose} modal={false}>
            <DialogContent className="md:max-w-2xl">
                <DialogHeader>
                    <DialogTitle>Set Beasiswa</DialogTitle>
                </DialogHeader>
                <form onSubmit={onHandleSubmit}>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <ComboboxField
                            label="Klasifikasi Surat"
                            name="klasifikasi_id"
                            placeholder="Pilih klasifikasi surat"
                            options={[
                                { value: '1', label: 'Klasifikasi 1' },
                                { value: '2', label: 'Klasifikasi 2' },
                            ]}
                            onChange={(value) => setData('klasifikasi_id', value)}
                            value={data.klasifikasi_id}
                        />
                        <ComboboxField
                            label="Tahun Akademik"
                            name="tahun_id"
                            placeholder="Pilih tahun akademik"
                            options={[]}
                            onChange={(value) => setData('tahun_id', value)}
                            value={data.tahun_id}
                        />
                        <AsyncComboboxField
                            label="Nim / Nama Mahasiswa"
                            placeholder="Cari mahasiswa berdasarkan NIM atau nama..."
                            endpoint="/api/v1/master-data/mahasiswa/search"
                            value={data.mahasiswa_id}
                            onValueChange={(value) => setData('mahasiswa_id', value)}
                            searchPlaceholder="Ketik NIM atau nama mahasiswa..."
                            emptyMessage="Nim / Nama Mahasiswa tidak ditemukan"
                        />
                        <Field
                            label="Kota"
                            name="kota"
                            type="text"
                            placeholder="Masukkan kota"
                            value={data.kota}
                            setValue={(value) => setData('kota', value)}
                            error={error.kota}
                        />
                        <SingleDateField
                            label="Tanggal"
                            name="tanggal"
                            value={data.tanggal}
                            setValue={(value) => setData('tanggal', value)}
                            error={error.tanggal}
                        />
                        <Field
                            label="Kepada"
                            name="kepada"
                            type="text"
                            placeholder="Masukkan kepada"
                            value={data.kepada}
                            setValue={(value) => setData('kepada', value)}
                            error={error.kepada}
                        />
                        <Field
                            label="Instansi"
                            name="instansi"
                            type="text"
                            placeholder="Masukkan instansi"
                            value={data.instansi}
                            setValue={(value) => setData('instansi', value)}
                            error={error.instansi}
                        />
                        <Field
                            label="Jabatan"
                            name="jabatan"
                            type="text"
                            placeholder="Masukkan jabatan"
                            value={data.jabatan}
                            setValue={(value) => setData('jabatan', value)}
                            error={error.jabatan}
                        />

                        <Field
                            label="alamat"
                            name="alamat"
                            type="text"
                            placeholder="Masukkan alamat"
                            value={data.alamat}
                            setValue={(value) => setData('alamat', value)}
                            error={error.alamat}
                        />
                    </div>
                    <div className="mt-4 flex justify-end">
                        <Button variant="primary" type="submit" onClick={() => console.log('Form submitted')}>
                            {processing && <LoaderIcon size={16} />}
                            {modalType === 'create-ajukan' ? 'Perbarui' : 'Simpan'}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default Modal;
