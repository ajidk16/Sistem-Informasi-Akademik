import { ComboboxField } from '@/components/shared/combobox-field';
import UploadField from '@/components/shared/upload-field';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Pembayaran } from '@/types/mahasiswa/mahasiswa';
import { Errors } from '@/types/prodi/kegiatan-akademik/kegiatan';
import { formatRupiah } from '@/utils';
import { useForm } from '@inertiajs/react';
import { toast } from 'sonner';

type ModalProps = {
    open: boolean;
    onClose: (value: boolean) => void;
    detail: Pembayaran | undefined;
};

const Modal = ({ open, onClose, detail }: ModalProps) => {
    const {
        data,
        setData,
        post,
        errors: _errors,
        reset,
    } = useForm({
        file: null as File | null,
        status: '',
    });
    const error: Errors = _errors;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission
        console.log(data);

        if (!data.file) {
            toast.error('Bukti pembayaran wajib diunggah');
            return;
        }

        const options = {
            onSuccess: () => {
                toast.success('Berhasil menyimpan kegiatan');
                onClose(false);
                reset();
            },
            onError: (errors: Errors) => {
                toast.error('Terjadi kesalahan saat menyimpan kegiatan', {
                    description: errors[Object.keys(errors)[0]],
                });
            },
            preserveScroll: true,
            // forceFormData: true,
        };

        post(route('pmb.pembayaran-formulir.update', detail?.id), options);
    };

    return (
        <Dialog open={open} onOpenChange={onClose} modal={false}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Konfirmasi Pembayaran</DialogTitle>
                </DialogHeader>
                {detail && (
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 gap-4">
                            <div>
                                <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Nama</Label>
                                <p className="text-base font-semibold">{detail.pmb_formulir?.nama ?? '-'}</p>
                            </div>
                            <div>
                                <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Harga</Label>
                                <p className="text-base font-semibold text-green-600">{formatRupiah(detail.jumlah)}</p>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <UploadField
                                label="Upload Bukti Pembayaran"
                                name="file"
                                onChange={(e) => setData('file', e.target.files ? e.target.files[0] : null)}
                                error={error.file}
                            />

                            <ComboboxField
                                label="Status"
                                options={[
                                    { value: 'batal', label: 'Batal' },
                                    { value: 'pending', label: 'Pending' },
                                    { value: 'success', label: 'Success' },
                                ]}
                                placeholder="Pilih status"
                                onChange={(value) => setData('status', value)}
                                value={data.status}
                            />
                            {/* <div className="flex items-center space-x-2">
                                <ToggleField name="status" checked={data.status} onChange={(checked) => setData('status', checked)} />
                                <Label className="text-sm">Konfirmasi pembayaran sudah valid</Label>
                            </div> */}

                            <div className="flex justify-end space-x-2 pt-4">
                                <Button type="button" variant="outline" onClick={() => onClose(false)}>
                                    Batal
                                </Button>
                                <Button type="submit" className="bg-green-600 hover:bg-green-700" disabled={!data.file}>
                                    Konfirmasi Pembayaran
                                </Button>
                            </div>
                        </form>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
};

export default Modal;
