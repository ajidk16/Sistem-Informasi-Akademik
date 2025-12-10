import { Field } from '@/components/shared/field';
import { FilterSelectInput } from '@/components/shared/filter-select-input';
import TextareaField from '@/components/shared/textarea-field';
import { ToggleField } from '@/components/shared/toggle-field';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Kampus } from '@/types/master-data/kampus';
import { Errors, KegiatanResponse } from '@/types/prodi/kegiatan-akademik/kegiatan';
import { InputSetupMataUji, SetupMataUji } from '@/types/prodi/kegiatan-akademik/setup-mata-uji';
import { useForm, usePage } from '@inertiajs/react';
import { LoaderIcon } from 'lucide-react';
import { useEffect } from 'react';
import { toast } from 'sonner';

interface AddModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    type?: string;
    editing?: SetupMataUji;
}

type DataProps = {
    setup_kegiatan_akademik: KegiatanResponse[];
    setup_kampus: Kampus[];
};

const AddModal = ({ open, onOpenChange, type, editing }: AddModalProps) => {
    const { setup_kegiatan_akademik, setup_kampus } = usePage<DataProps>().props;

    const {
        data,
        setData,
        post,
        put,
        reset,
        processing,
        errors: _errors,
    } = useForm<InputSetupMataUji>({
        kode: '',
        nama: '',
        kegiatan_id: '',
        isi_materi: '',
        keterangan: '',
        kampus_id: '',
        status: false,
    });

    useEffect(() => {
        if (type === 'edit' && editing) {
            setData({
                kode: editing.kode,
                nama: editing.nama,
                kegiatan_id: editing.kegiatan_id.toString(),
                isi_materi: editing.isi_materi,
                keterangan: editing.keterangan,
                kampus_id: editing.kampus_id.toString(),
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
            put(route('prodi.kegiatan-akademik.setup-mata-uji.update', editing?.id), options);
        } else {
            post(route('prodi.kegiatan-akademik.setup-mata-uji.store'), options);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange} modal={false}>
            <DialogContent className="md:max-w-3xl">
                <DialogHeader>
                    <DialogTitle>Tambah Poin Mahasiswa</DialogTitle>
                </DialogHeader>
                <form onSubmit={onHandleSubmit}>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <Field
                            label="Kode"
                            name="kode"
                            type="text"
                            placeholder="Masukkan kode"
                            value={data.kode}
                            setValue={(value) => setData('kode', value)}
                            error={error.kode}
                        />
                        <Field
                            label="Nama"
                            name="nama"
                            type="text"
                            placeholder="Masukkan nama"
                            value={data.nama}
                            setValue={(value) => setData('nama', value)}
                            error={error.nama}
                        />
                        <FilterSelectInput
                            label="Kegiatan"
                            name="kegiatan_id"
                            placeholder="Pilih kegiatan"
                            options={setup_kegiatan_akademik.map((kegiatan) => ({
                                value: kegiatan.id.toString(),
                                label: `${kegiatan.nama}`,
                            }))}
                            onChange={(value) => setData('kegiatan_id', value)}
                            value={data.kegiatan_id}
                        />
                        <FilterSelectInput
                            label="Kampus"
                            name="kampus_id"
                            placeholder="Pilih kampus"
                            options={setup_kampus.map((kampus) => ({
                                value: kampus.id.toString(),
                                label: `${kampus.kode} - ${kampus.nama}`,
                            }))}
                            onChange={(value) => setData('kampus_id', value)}
                            value={data.kampus_id}
                        />
                        <TextareaField
                            label="Isi Materi"
                            name="isi_materi"
                            placeholder="Masukkan isi materi"
                            value={data.isi_materi}
                            setValue={(value) => setData('isi_materi', value)}
                            error={error.isi_materi}
                        />
                        <TextareaField
                            label="Keterangan"
                            name="keterangan"
                            placeholder="Masukkan keterangan"
                            value={data.keterangan}
                            setValue={(value) => setData('keterangan', value)}
                            error={error.keterangan}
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
                        <Button variant="primary" type="submit" onClick={() => console.log('Form submitted')}>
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
