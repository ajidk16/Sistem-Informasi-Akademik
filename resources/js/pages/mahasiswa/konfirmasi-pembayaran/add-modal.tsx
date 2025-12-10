import { ComboboxField } from '@/components/shared/combobox-field';
import { Field } from '@/components/shared/field';
import { SingleDateField } from '@/components/shared/single-date-field';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Mahasiswa, TrxBipotMahasiswa } from '@/types/mahasiswa/mahasiswa';
import { Errors } from '@/types/prodi/kegiatan-akademik/kegiatan';
import { useForm, usePage } from '@inertiajs/react';
import { LoaderIcon } from 'lucide-react';
import { toast } from 'sonner';
import KonfirmasiPembayaranStore from './store';

interface AddModalProps {
    type?: string;
    editing?: TrxBipotMahasiswa;
}

type DataProps = {
    mahasiswa: Mahasiswa;
};

const AddModal = ({ type, editing }: AddModalProps) => {
    const { mahasiswa } = usePage<DataProps>().props;

    console.log(mahasiswa);

    const { open, setOpen } = KonfirmasiPembayaranStore();

    const {
        data,
        setData,
        post,
        put,
        reset,
        processing,
        errors: _errors,
    } = useForm({
        rekening_id: '',
        tanggal: '',
        metode_id: '',
        bukti_setor: '',
        dibayar: '',
        pemilik_rekening: '',
        nominal: '',
        catatan: '',
        file: '',
    });

    // useEffect(() => {
    //     if (type === 'edit' && editing) {
    //         setData('rekening_id', editing?.rekening_id?.toString() ?? '');
    //         setData('tanggal', editing?.tanggal?.toString() ?? '');
    //         setData('metode_id', editing?.metode_id?.toString() ?? '');
    //         setData('bukti_setor', editing?.bukti_setor?.toString() ?? '');
    //         setData('dibayar', editing?.dibayar?.toString() ?? '');
    //         setData('dibayar', editing?.dibayar?.toString() ?? '');
    //     } else {
    //         reset();
    //     }
    // }, [type, editing, setData, reset]);

    const error: Errors = _errors;

    const onHandleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const options = {
            onSuccess: () => {
                toast.success(type === 'edit' ? 'Data berhasil diperbarui' : 'Data berhasil ditambahkan');
                reset();
            },
            onError: (errors: Errors) => {
                toast.error('Terjadi kesalahan saat menyimpan data', {
                    description: errors[Object.keys(errors)[0]],
                });
            },
            preserveScroll: true,
        };

        if (type === 'edit') {
            put(route('bauk.her-reg-pembayaran.update', editing?.id), options);
        } else {
            post(route('bauk.her-reg-pembayaran.store'), options);
        }
    };

    const handleClose = () => {
        setOpen(false);
    };

    return (
        <Dialog open={open} onOpenChange={handleClose} modal={false}>
            <DialogContent className="md:max-w-3xl">
                <DialogHeader>
                    <DialogTitle>Upload Bukti Pembayaran</DialogTitle>
                </DialogHeader>
                <form onSubmit={onHandleSubmit}>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <ComboboxField
                            label="Ke Rekening"
                            options={[]}
                            value={data.rekening_id}
                            onChange={(value) => setData('rekening_id', value)}
                            error={error.rekening_id}
                        />
                        <ComboboxField
                            label="Metode Pembayaran"
                            options={[
                                {
                                    value: 'bank_transfer',
                                    label: 'Transfer Bank',
                                },
                                {
                                    value: 'credit_card',
                                    label: 'Kartu Kredit',
                                },
                                {
                                    value: 'e_wallet',
                                    label: 'Dompet Digital',
                                },
                                {
                                    value: 'cash',
                                    label: 'Tunai',
                                },
                            ]}
                            value={data.metode_id}
                            onChange={(value) => setData('metode_id', value)}
                            error={error.metode_id}
                        />
                        <SingleDateField
                            label="Tanggal Setor"
                            value={data.tanggal}
                            setValue={(value) => setData('tanggal', value)}
                            error={error.tanggal}
                        />
                        <Field
                            label="Bukti Setor/Transfer"
                            name="bukti_setor"
                            value={data.bukti_setor}
                            setValue={(value) => setData('bukti_setor', value)}
                            error={error.bukti_setor}
                        />
                        <Field
                            label="Dibayar dari bank"
                            name="dibayar"
                            value={data.dibayar}
                            setValue={(value) => setData('dibayar', value)}
                            error={error.dibayar}
                        />
                        <Field
                            label="Pemilik Rekening"
                            name="pemilik_rekening"
                            value={data.pemilik_rekening}
                            setValue={(value) => setData('pemilik_rekening', value)}
                            error={error.pemilik_rekening}
                        />
                        <Field
                            label="Catatan"
                            name="catatan"
                            value={data.catatan}
                            setValue={(value) => setData('catatan', value)}
                            error={error.catatan}
                        />
                        <Field
                            label="File Bukti"
                            name="file"
                            type="file"
                            value={data.file}
                            setValue={(value) => setData('file', value)}
                            error={error.file}
                        />
                    </div>
                    <div className="mt-4 flex justify-start gap-2">
                        <Button type="reset" variant="outline" onClick={() => handleClose()}>
                            Batal
                        </Button>
                        <Button type="submit" onClick={() => console.log('Form submitted')}>
                            {processing && <LoaderIcon size={16} />}
                            Ajukan Konfirmasi Pembayaran
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default AddModal;
