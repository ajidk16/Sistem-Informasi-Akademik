import { Field } from '@/components/shared/field';
import TextareaField from '@/components/shared/textarea-field';
import { ToggleField } from '@/components/shared/toggle-field';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useForm } from '@inertiajs/react';
import { LoaderIcon } from 'lucide-react';
import { useEffect } from 'react';

interface AddModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    type?: string;
    editing?: {
        id?: string;
        nama: string;
        kode: string;
        keterangan: string;
        non_akademik: boolean;
        mbkm: boolean;
        ta: boolean;
        status: boolean;
    };
}

type Errors = Record<string, string>;

type FormData = {
    nama: string;
    kode: string;
    keterangan: string;
    non_akademik: boolean;
    mbkm: boolean;
    ta: boolean;
    status: boolean;
};

const AddModal = ({ open, onOpenChange, type, editing }: AddModalProps) => {
    const {
        data,
        setData,
        post,
        put,
        reset,
        processing,
        errors: _errors,
    } = useForm<FormData>({
        nama: '',
        kode: '',
        keterangan: '',
        non_akademik: false,
        mbkm: false,
        ta: false,
        status: false,
    });

    useEffect(() => {
        if (type === 'edit' && editing) {
            setData({
                nama: editing.nama,
                kode: editing.kode,
                keterangan: editing.keterangan,
                non_akademik: editing.non_akademik,
                mbkm: editing.mbkm,
                ta: editing.ta,
                status: editing.status,
            });
        } else {
            reset();
        }
    }, [type, editing, setData, reset]);

    const error: Errors = _errors;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        document.body.style.pointerEvents = '';

        if (type === 'edit') {
            put(route('prodi.kegiatan-akademik.jenis-aktivitas.update', editing?.id), {
                onSuccess: () => {
                    onOpenChange(false);
                },
            });
        } else {
            post(route('prodi.kegiatan-akademik.jenis-aktivitas.store'), {
                onSuccess: () => {
                    handleClose();
                },
                onFinish: () => {
                    document.body.style.pointerEvents = ''; // <--- kembalikan di sini
                },
            });
        }
    };

    const handleClose = () => {
        onOpenChange(false);
        setData({
            nama: '',
            kode: '',
            keterangan: '',
            non_akademik: false,
            mbkm: false,
            ta: false,
            status: false,
        });
        reset();
        document.body.style.pointerEvents = '';
    };

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className="md:max-w-xl">
                <DialogHeader>
                    <DialogTitle>Tambah Jenis Aktivitas</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <Field
                            label="Nama"
                            name="nama"
                            placeholder="Masukkan nama jenis aktivitas"
                            value={data.nama}
                            setValue={(value) => setData('nama', value)}
                            error={error.nama}
                        />
                        <Field
                            label="Kode"
                            name="kode"
                            placeholder="Masukkan kode jenis aktivitas"
                            value={data.kode}
                            setValue={(value) => setData('kode', value)}
                            error={error.kode}
                        />
                        <div className="col-span-2">
                            <TextareaField
                                label="Keterangan"
                                name="keterangan"
                                placeholder="Masukkan keterangan jenis aktivitas"
                                value={data.keterangan}
                                setValue={(value) => setData('keterangan', value)}
                                error={error.keterangan}
                            />
                        </div>
                        <ToggleField
                            label="Non Akademik"
                            name="non_akademik"
                            checked={data.non_akademik}
                            onChange={(checked) => setData('non_akademik', checked)}
                        />
                        <ToggleField label="MBKM" name="mbkm" checked={data.mbkm} onChange={(checked) => setData('mbkm', checked)} />
                        <ToggleField label="TA" name="ta" checked={data.ta} onChange={(checked) => setData('ta', checked)} />
                        <ToggleField
                            label="Status"
                            name="status"
                            checked={data.status}
                            onChange={(checked) => setData('status', checked)}
                            error={error.status}
                        />
                    </div>
                    <div className="mt-4 flex justify-end gap-2">
                        <Button variant="secondary" type="button" onClick={handleClose}>
                            Batal
                        </Button>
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
