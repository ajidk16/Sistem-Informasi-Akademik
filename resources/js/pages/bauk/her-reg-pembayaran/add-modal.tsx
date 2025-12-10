import { ComboboxField } from '@/components/shared/combobox-field';
import { Field } from '@/components/shared/field';
import TextareaField from '@/components/shared/textarea-field';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { InputBipot } from '@/types/bauk/pembayaran';
import { Mahasiswa, TrxBipotMahasiswa } from '@/types/mahasiswa/mahasiswa';
import { BiayaPotongan } from '@/types/master-data/biaya/biaya-potongan';
import { Errors } from '@/types/prodi/kegiatan-akademik/kegiatan';
import { useForm, usePage } from '@inertiajs/react';
import { LoaderIcon } from 'lucide-react';
import { useEffect } from 'react';
import { toast } from 'sonner';

interface AddModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    type?: string;
    editing?: TrxBipotMahasiswa;
}

type DataProps = {
    bipot_detail: { id: string; urutan: number; tambahan_nama: string; bipot: BiayaPotongan }[];
    mahasiswa: Mahasiswa;
};

const AddModal = ({ open, onOpenChange, type, editing }: AddModalProps) => {
    const { mahasiswa, bipot_detail } = usePage<DataProps>().props;

    const {
        data,
        setData,
        post,
        put,
        reset,
        processing,
        errors: _errors,
    } = useForm<InputBipot>({
        bipot_detail_id: '',
        jumlah: '',
        nominal: '',
        bayar: '',
        catatan: '',
    });

    useEffect(() => {
        if (type === 'edit' && editing) {
            setData('bipot_detail_id', editing?.bipot_detail_id?.toString() ?? '');
            setData('jumlah', editing?.jumlah?.toString() ?? '');
            setData('nominal', editing?.nominal?.toString() ?? '');
            setData('bayar', editing?.bayar?.toString() ?? '');
            setData('catatan', editing?.catatan?.toString() ?? '');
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
                onOpenChange(false);
            },
            onError: (errors: Errors) => {
                toast.error('Terjadi kesalahan saat menyimpan data', {
                    description: errors[Object.keys(errors)[0]],
                });
            },
            preserveScroll: true,
        };

        data.mahasiswa_id = mahasiswa.id.toString();
        data.tahun_id = mahasiswa.tahun_id.toString();
        data.kampus_id = mahasiswa.kampus_id;
        data.pmb_id = mahasiswa.pmb_id;

        if (type === 'edit') {
            put(route('bauk.her-reg-pembayaran.update', editing?.id), options);
        } else {
            post(route('bauk.her-reg-pembayaran.store'), options);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange} modal={false}>
            <DialogContent className="md:max-w-xl">
                <DialogHeader>
                    <DialogTitle>Tambah Bipot</DialogTitle>
                </DialogHeader>
                <form onSubmit={onHandleSubmit}>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <ComboboxField
                            label="BIPOT"
                            name="bipot_detail_id"
                            options={bipot_detail.map((item) => ({
                                value: item?.id?.toString(),
                                label: item?.bipot?.nama ?? '-',
                            }))}
                            onChange={(value) => setData('bipot_detail_id', value)}
                            value={data.bipot_detail_id}
                            error={error.bipot_detail_id}
                        />
                        <Field
                            label="jumlah"
                            name="jumlah"
                            type="text"
                            placeholder="Masukkan jumlah"
                            value={data.jumlah}
                            setValue={(value) => setData('jumlah', value)}
                            error={error.jumlah}
                        />

                        <Field
                            label="Bayar Rp."
                            name="nominal"
                            type="text"
                            placeholder="Masukkan nominal"
                            value={data.nominal}
                            setValue={(value) => setData('nominal', value)}
                            error={error.nominal}
                        />
                        <Field
                            label="Dibayar"
                            name="bayar"
                            type="text"
                            placeholder="Masukkan bayar"
                            value={data.bayar}
                            setValue={(value) => setData('bayar', value)}
                            error={error.bayar}
                        />

                        <div className="col-span-2">
                            <TextareaField
                                label="catatan"
                                name="catatan"
                                placeholder="Masukkan catatan"
                                value={data.catatan}
                                setValue={(value) => setData('catatan', value)}
                                error={error.catatan}
                            />
                        </div>
                    </div>
                    <div className="mt-4 flex justify-end gap-2">
                        {/* <Button variant="outline" onClick={() => onOpenChange(false)}>
                            Batal
                        </Button> */}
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
