import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Errors } from '@/types/prodi/kegiatan-akademik/kegiatan';
import { formatRupiah } from '@/utils';
import { router } from '@inertiajs/react';
import { Banknote } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { useModalStore } from '../../store';

const Modal = () => {
    const { isOpen, closeModal, modalType, modalData } = useModalStore();
    const [filter] = useState({
        rekening: '1',
        metode: 'transfer',
        tanggal: new Date().toISOString().split('T')[0],
        noBukti: '72389472384',
        dariBank: 'BNI',
        keterangan: 'cicil',
    });

    const handleClose = () => {
        closeModal();
    };

    const options = {
        preserveScroll: true,
        onSuccess: () => {
            modalData?.map((item) => {
                item.bayar = item.bayar + item.dibayar;
                item.dibayar = 0;
            });

            closeModal();
            toast.success('Data berhasil disimpan');
        },
        onError: (errors: Errors) => {
            toast.error('Terjadi kesalahan saat menyimpan kegiatan', {
                description: errors[Object.keys(errors)[0]],
            });
        },
    };

    const totalSisaBayar = modalData?.reduce((sum, item) => sum + (item.dibayar || 0), 0) || 0;

    const handleSubmit = () => {
        router.post(
            route('bauk.her-reg-pembayaran.update-pembayaran'),
            {
                filter,
                data: JSON.stringify(modalData),
            },
            options,
        );
    };

    return (
        <Dialog open={modalType === 'buat-tagihan' && isOpen} onOpenChange={handleClose} modal={false}>
            <DialogContent className="md:max-w-xl">
                <DialogHeader>
                    <DialogTitle>Pilih Rekening Bank</DialogTitle>
                </DialogHeader>

                <div className="space-y-6">
                    <div className="text-center">
                        <p className="mb-4 text-muted-foreground">Jumlah nominal yang harus anda bayarkan adalah:</p>
                        <div className="mb-2 text-4xl font-bold text-primary">Rp. {formatRupiah(totalSisaBayar)}</div>
                        <p className="cursor-pointer text-sm text-primary underline">Biaya tersebut belum termasuk biaya Admin.</p>
                    </div>

                    <div className="rounded-lg border bg-muted/50 p-4">
                        <p className="text-sm leading-relaxed text-muted-foreground">
                            Pastikan tagihan tersebut sudah sesuai. Setelah melanjutkan proses Pembuatan Tagihan maka tagihan tidak dapat dibatalkan
                        </p>
                    </div>

                    <div className="flex justify-center">
                        <Button onClick={handleSubmit}>
                            <Banknote size={16} />
                            Buat Tagihan Pembayaran
                        </Button>
                    </div>

                    <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 dark:border-yellow-800 dark:bg-yellow-900/20">
                        <p className="text-sm text-yellow-800 dark:text-yellow-200">
                            Mohon pastikan untuk menyelesaikan pembayaran sebelum batas waktu berakhir. Untuk mengecek berapa banyak waktu yang Anda
                            punya untuk menyelesaikan pembayaran, pergi ke Daftar Pembayaran.
                        </p>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default Modal;
