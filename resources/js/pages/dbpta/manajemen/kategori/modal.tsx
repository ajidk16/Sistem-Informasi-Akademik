import { ComboboxField } from '@/components/shared/combobox-field';
import { Field } from '@/components/shared/field';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Errors } from '@/types/prodi/kegiatan-akademik/kegiatan';
import { useForm } from '@inertiajs/react';
import { LoaderIcon } from 'lucide-react';
import { useEffect } from 'react';
import { toast } from 'sonner';
import { useModalStore } from './store';
import { ToggleField } from '@/components/shared/toggle-field';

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
        fakultas_id: '',
        prodi_id: '',
        nama: '',
        status: false as boolean,
    });

    useEffect(() => {
        if (modalType === 'create-kategori' && modalData) {
            // setData('kota', modalData.kota.toString());
            // setData('prodi_id', modalData.id.toString());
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
                toast.success(modalType === 'create-kategori' ? 'Kegiatan berhasil diperbarui' : 'Kegiatan berhasil ditambahkan');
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
        if (modalType === 'create-kategori') {
            post(route('prodi.beasiswa.store'), options);
        }
    };

    const handleClose = () => {
        closeModal();
    };

    return (
        <Dialog open={modalType === 'create-kategori' && isOpen} onOpenChange={handleClose} modal={false}>
            <DialogContent className="md:max-w-xl">
                <DialogHeader>
                    <DialogTitle>Edit Kategori</DialogTitle>
                </DialogHeader>
                <form onSubmit={onHandleSubmit}>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-1">
                        <ComboboxField
                            label="Fakultas"
                            name="fakultas_id"
                            placeholder="Pilih fakultas"
                            options={[
                                { value: '1', label: 'Fakultas 1' },
                                { value: '2', label: 'Fakultas 2' },
                            ]}
                            onChange={(value) => setData('fakultas_id', value)}
                            value={data.fakultas_id}
                        />
                        <ComboboxField
                            label="Prodi"
                            name="prodi_id"
                            placeholder="Pilih prodi"
                            options={[]}
                            onChange={(value) => setData('prodi_id', value)}
                            value={data.prodi_id}
                        />
                        <Field
                            label="nama"
                            name="nama"
                            type="text"
                            placeholder="Masukkan nama"
                            value={data.nama}
                            setValue={(value) => setData('nama', value)}
                            error={error.nama}
                        />
                        <ToggleField
                            label='Status'
                            name='status'
                            checked={data.status}
                            onChange={(value) => setData('status', value)}
                        />
                    </div>
                    <div className="mt-4 flex justify-end">
                        <Button variant="primary" type="submit" onClick={() => console.log('Form submitted')}>
                            {processing && <LoaderIcon size={16} />}
                            {modalType === 'create-kategori' ? 'Perbarui' : 'Simpan'}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default Modal;
