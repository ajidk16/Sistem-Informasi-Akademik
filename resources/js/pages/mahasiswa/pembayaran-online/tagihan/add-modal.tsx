import { Field } from '@/components/shared/field';
import { SingleDateField } from '@/components/shared/single-date-field';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Mahasiswa } from '@/types/mahasiswa/mahasiswa';
import { Errors } from '@/types/prodi/kegiatan-akademik/kegiatan';
import { useForm, usePage } from '@inertiajs/react';
import { LoaderIcon } from 'lucide-react';
import { useEffect } from 'react';
import { toast } from 'sonner';
import TagihanStore from './store';

type DataProps = {
    mahasiswa: Mahasiswa;
};

const AddModal = () => {
    const { mahasiswa } = usePage<DataProps>().props;

    console.log(mahasiswa);

    const { editing, type, open, setOpen } = TagihanStore();

    const {
        data,
        setData,
        post,
        put,
        reset,
        processing,
        errors: _errors,
    } = useForm({
        jumlah: '',
        tanggal: '',
    });

    console.log('editing:', editing);

    useEffect(() => {
        if (type === 'edit' && editing) {
            setData('jumlah', editing?.jumlah?.toString() ?? '');
            setData('tanggal', editing?.tanggal?.toString() ?? '');
        } else {
            reset();
        }
    }, [type, editing, setData, reset]);

    const error: Errors = _errors;

    const onHandleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const options = {
            onSuccess: () => {
                toast.success(type === 'edit' ? 'Data berhasil diperbarui' : 'Data berhasil ditambahkan');
                reset();
                setOpen(false);
            },
            onError: (errors: Errors) => {
                toast.error('Terjadi kesalahan saat menyimpan data', {
                    description: errors[Object.keys(errors)[0]],
                });
            },
            preserveScroll: true,
        };

        if (type === 'edit') {
            put(route('mahasiswa.pembayaran-online.update', editing?.id), options);
        } else {
            post(route('mahasiswa.pembayaran-online.store'), options);
        }
    };

    const handleClose = () => {
        setOpen(false);
    };

    return (
        <Dialog open={open} onOpenChange={handleClose} modal={false}>
            <DialogContent className="md:max-w-md">
                <DialogHeader>
                    <DialogTitle>{!type ? 'Tambah Pembayaran' : 'Update Pembayaran'}</DialogTitle>
                </DialogHeader>
                <form onSubmit={onHandleSubmit}>
                    <div className="grid grid-cols-1 gap-4">
                        <SingleDateField
                            label="Tanggal Setor"
                            value={data.tanggal}
                            setValue={(value) => setData('tanggal', value)}
                            error={error.tanggal}
                        />
                        <Field
                            label="Dibayar dari bank"
                            name="jumlah"
                            value={data.jumlah}
                            setValue={(value) => setData('jumlah', value)}
                            error={error.jumlah}
                        />
                    </div>
                    <div className="mt-4 flex justify-start gap-2">
                        <Button type="reset" variant="outline" onClick={() => handleClose()}>
                            Batal
                        </Button>
                        <Button type="submit" onClick={() => console.log('Form submitted')}>
                            {processing && <LoaderIcon size={16} />}
                            Update
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default AddModal;
