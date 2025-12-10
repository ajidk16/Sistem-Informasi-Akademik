import { Field } from '@/components/shared/field';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader } from '@/components/ui/dialog';
import { router, useForm, usePage } from '@inertiajs/react';
import { DialogTitle } from '@radix-ui/react-dialog';
import { toast } from 'sonner';
import { TypeProps } from '.';
import { useModalStore } from './store';

const TokenModal = () => {
    const { isOpen, closeModal, modalType, modalData } = useModalStore();
    const { id, krs } = usePage<TypeProps>().props;
    const { data, setData, reset } = useForm({
        token: '',
        krs_id: id,
    });

    const payload = {
        krs_id: krs?.id,
        mahasiswa_id: krs?.mahasiswa_id,
        jadwal_kuliah_id: krs?.jadwal_id,
        jadwal_mengajar_id: modalData?.id,
        jenis_presensi_id: 1,
        tanggal: new Date().toISOString().split('T')[0],
        jam: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
        qrcode: false as boolean,
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Validate the form data
        if (!data.token) {
            return;
        }

        if (data.token !== modalData?.token) {
            toast.error('Token tidak valid');
            return;
        }

        // Validate token time window
        if (!modalData?.jam_mulai || !modalData?.jam_selesai) {
            toast.error('Data waktu presensi tidak valid');
            return;
        }

        const currentTime = new Date().toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
        });

        // Validate current date matches modalData.tanggal
        if (modalData?.tanggal) {
            const currentDate = new Date().toISOString().split('T')[0];
            if (currentDate !== modalData.tanggal) {
                toast.error('Presensi hanya dapat dilakukan pada tanggal yang telah ditentukan');
                return;
            }
        }

        // Convert time strings to comparable format
        const timeToMinutes = (timeStr: string): number => {
            const [hours, minutes] = timeStr.split(':').map(Number);
            return hours * 60 + minutes;
        };

        const currentMinutes = timeToMinutes(currentTime);
        const startMinutes = timeToMinutes(modalData.jam_mulai);
        const endMinutes = timeToMinutes(modalData.jam_selesai);

        // Add tolerance/grace period (e.g., 15 minutes after end time)
        const gracePeriodMinutes = 15;
        const extendedEndMinutes = endMinutes + gracePeriodMinutes;

        if (currentMinutes < startMinutes) {
            toast.error(`Presensi belum dapat dilakukan. Waktu mulai: ${modalData.jam_mulai}`);
            return;
        }

        if (currentMinutes > extendedEndMinutes) {
            toast.error(`Waktu presensi telah berakhir. Batas waktu: ${modalData.jam_selesai} (+ ${gracePeriodMinutes} menit)`);
            return;
        }

        // Optional: Show warning if within grace period
        if (currentMinutes > endMinutes && currentMinutes <= extendedEndMinutes) {
            toast.warning('Anda sedang dalam masa tenggang waktu presensi');
        }

        // Submit the form data
        router.post(route('prodi.presensi-mengajar-dosen.edit.daftar-hadir.update', { id: krs.uuid, id_daftar_hadir: modalData?.id }), payload, {
            preserveState: true,
            preserveScroll: true,
            only: ['data_krs'],
            onSuccess: () => {
                toast.success(`Token Berhasil disubmit`);
                reset();
                closeModal();
            },
            onError: (errors) => {
                console.log('errors', errors);
            },
        });
    };

    return (
        <Dialog open={modalType === 'token' && isOpen} onOpenChange={closeModal} modal={false}>
            <DialogContent className="max-w-xl">
                <DialogHeader>
                    <DialogTitle>Masukkan Token Pertemuan Ke {modalData?.pertemuan}</DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-4">
                        <Field
                            label="Token"
                            name="token"
                            placeholder="Masukkan token"
                            value={data.token}
                            setValue={(value) => setData('token', value)}
                        />
                    </div>
                    <div className="flex justify-start">
                        <Button type="submit">Submit</Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default TokenModal;
