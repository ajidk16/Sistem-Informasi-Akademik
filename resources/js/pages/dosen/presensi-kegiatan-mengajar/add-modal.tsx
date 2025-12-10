import { ComboboxField } from '@/components/shared/combobox-field';
import { DynamicRadioGroup } from '@/components/shared/dynamic-radio-group';
import { Field } from '@/components/shared/field';
import { SingleDateField } from '@/components/shared/single-date-field';
import TextareaField from '@/components/shared/textarea-field';
import { ToggleField } from '@/components/shared/toggle-field';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Errors } from '@/types/prodi/kegiatan-akademik/kegiatan';
import { InputPresensi, JadwalMengajar } from '@/types/prodi/presensi-mengajar-dosen';
import { useForm, usePage } from '@inertiajs/react';
import { LoaderIcon } from 'lucide-react';
import { useEffect } from 'react';
import { toast } from 'sonner';
import { PropDatabase } from './edit';

interface AddModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    type?: string;
    editing?: JadwalMengajar;
}

const AddModal = ({ open, onOpenChange, type, editing }: AddModalProps) => {
    const { mengajar_dosen, id, dosen, user } = usePage<PropDatabase>().props;

    const roles = user?.role_name === 'DOSEN' && user?.id;

    const {
        data,
        setData,
        post,
        put,
        reset,
        processing,
        errors: _errors,
    } = useForm<InputPresensi>({
        pertemuan: '',
        tanggal: '',
        jam_mulai: '',
        jam_selesai: '',
        status_kelompok: false,
        dosen_id: roles.toString() ?? '',
        catatan: '',
        bentuk_kegiatan: '',
        jadwal_kuliah_id: id,
        tahun_akademik_id: mengajar_dosen?.tahun_akademik_id,
    });

    useEffect(() => {
        if (type === 'edit' && editing) {
            setData({
                pertemuan: editing?.pertemuan ?? '',
                tanggal: editing?.tanggal ?? '',
                jam_mulai: editing?.jam_mulai ?? '',
                jam_selesai: editing?.jam_selesai ?? '',
                status_kelompok: editing?.status_kelompok ?? false,
                dosen_id: editing?.dosen_id?.toString() ?? '',
                catatan: editing?.catatan ?? '',
                bentuk_kegiatan: editing?.bentuk_kegiatan ?? '',
                jadwal_kuliah_id: editing?.jadwal_kuliah_id?.toString() ?? '0',
                tahun_akademik_id: editing?.tahun_akademik_id?.toString() ?? '0',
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
                toast.success(type === 'edit' ? 'Kehadiran berhasil diperbarui' : 'Kehadiran berhasil ditambahkan');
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
            put(route('dosen.presensi-kegiatan-mengajar.update', editing?.id), options);
        } else {
            post(route('dosen.presensi-kegiatan-mengajar.store'), options);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange} modal={false}>
            <DialogContent className="md:max-w-xl">
                <DialogHeader>
                    <DialogTitle>Tambah Kehadiran</DialogTitle>
                </DialogHeader>
                <ScrollArea className="h-[80svh]">
                    <form onSubmit={onHandleSubmit}>
                        <div className="grid grid-cols-1 gap-4">
                            <Field
                                label="pertemuan ke"
                                name="pertemuan"
                                type="text"
                                placeholder="Masukkan pertemuan ke"
                                value={data.pertemuan}
                                setValue={(value) => setData('pertemuan', value)}
                                error={error.pertemuan}
                            />
                            <SingleDateField
                                label="Tanggal Pertemuan"
                                name="tanggal"
                                value={data.tanggal}
                                setValue={(value) => setData('tanggal', value)}
                                error={error.tanggal}
                            />
                            <div className="col-span-1">
                                <Label>Jam Mulai</Label>
                                <div className="mt-0.5 grid grid-cols-2 gap-4">
                                    <Input
                                        type="time"
                                        className="w-full"
                                        name="jam_mulai"
                                        value={data.jam_mulai}
                                        onChange={(e) => setData('jam_mulai', e.target.value)}
                                    />
                                    <Input
                                        type="time"
                                        className="w-full"
                                        name="jam_selesai"
                                        value={data.jam_selesai}
                                        onChange={(e) => setData('jam_selesai', e.target.value)}
                                    />
                                </div>
                            </div>
                            <ToggleField
                                label="Sesuai Kelompok"
                                name="status_kelompok"
                                checked={data.status_kelompok}
                                onChange={(checked) => setData('status_kelompok', checked)}
                                error={error.status_kelompok}
                            />
                            <ComboboxField
                                label="Pemberian Kuliah"
                                name="dosen_id"
                                options={dosen.map((d) => ({
                                    value: d.id.toString(),
                                    label: d.name,
                                }))}
                                onChange={(value) => setData('dosen_id', value)}
                                value={data.dosen_id}
                                error={error.dosen_id}
                                disabled={user?.role_name === 'DOSEN'}
                            />
                            <TextareaField
                                label="catatan"
                                name="catatan"
                                placeholder="Masukkan catatan"
                                value={data.catatan}
                                setValue={(value) => setData('catatan', value)}
                                error={error.catatan}
                            />
                            <DynamicRadioGroup
                                label="Bentuk Kehadiran"
                                options={[
                                    { id: 'kuliah', label: 'Kuliah', value: 'kuliah' },
                                    { id: 'uts', label: 'UTS', value: 'uts' },
                                    { id: 'uas', label: 'UAS', value: 'uas' },
                                ]}
                                defaultValue={data.bentuk_kegiatan}
                                onValueChange={(value) => setData('bentuk_kegiatan', value)}
                                name="bentuk_kegiatan"
                            />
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
                </ScrollArea>
            </DialogContent>
        </Dialog>
    );
};

export default AddModal;
