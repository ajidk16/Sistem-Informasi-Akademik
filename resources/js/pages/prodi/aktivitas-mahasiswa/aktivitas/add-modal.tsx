import { Field } from '@/components/shared/field';
import { FilterSelectInput } from '@/components/shared/filter-select-input';
import TextareaField from '@/components/shared/textarea-field';
import { ToggleField } from '@/components/shared/toggle-field';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useForm } from '@inertiajs/react';

interface AddModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

type Errors = Record<string, string>;

type FormData = {
    tahun_akademik: string;
    jenis_aktivitas: string;
    jenis_anggota: string;
    program_mbkm: string;
    judul: string;
    lokasi: string;
    keterangan: string;
    status: boolean;
};

const AddModal = ({ open, onOpenChange }: AddModalProps) => {
    const {
        data,
        setData,
        errors: _errors,
    } = useForm<FormData>({
        tahun_akademik: '',
        jenis_aktivitas: '',
        jenis_anggota: '',
        program_mbkm: '',
        judul: '',
        lokasi: '',
        keterangan: '',
        status: false,
    });

    const error: Errors = _errors;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="md:max-w-xl">
                <DialogHeader>
                    <DialogTitle>Tambah Aktivitas Mahasiswa</DialogTitle>
                </DialogHeader>
                <form>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <Field
                            label="Judul"
                            name="judul"
                            type="text"
                            placeholder="Masukkan judul"
                            value={data.judul}
                            setValue={(value) => setData('judul', value)}
                            error={error.judul}
                        />
                        <Field
                            label="Lokasi"
                            name="lokasi"
                            type="text"
                            placeholder="Masukkan lokasi"
                            value={data.lokasi}
                            setValue={(value) => setData('lokasi', value)}
                            error={error.lokasi}
                        />
                        <FilterSelectInput
                            label="Tahun Akademik"
                            name="tahun_akademik"
                            placeholder="Pilih tahun akademik"
                            options={[]}
                            onChange={(value) => setData('tahun_akademik', value)}
                            value={data.tahun_akademik}
                        />
                        <FilterSelectInput
                            label="Jenis Aktivitas"
                            name="jenis_aktivitas"
                            placeholder="Pilih jenis aktivitas"
                            options={[
                                { value: 'kuliah', label: 'Kuliah' },
                                { value: 'praktikum', label: 'Praktikum' },
                                { value: 'seminar', label: 'Seminar' },
                            ]}
                            onChange={(value) => setData('jenis_aktivitas', value)}
                            value={data.jenis_aktivitas}
                        />
                        <FilterSelectInput
                            label="Jenis Anggota"
                            name="jenis_anggota"
                            placeholder="Pilih jenis anggota"
                            options={[
                                { value: 'mahasiswa', label: 'Mahasiswa' },
                                { value: 'dosen', label: 'Dosen' },
                                { value: 'staff', label: 'Staff' },
                            ]}
                            onChange={(value) => setData('jenis_anggota', value)}
                            value={data.jenis_anggota}
                        />
                        <FilterSelectInput
                            label="Program MBKM"
                            name="program_mbkm"
                            placeholder="Pilih program MBKM"
                            options={[
                                { value: 'magang', label: 'Magang' },
                                { value: 'penelitian', label: 'Penelitian' },
                                { value: 'pengabdian', label: 'Pengabdian' },
                            ]}
                            onChange={(value) => setData('program_mbkm', value)}
                            value={data.program_mbkm}
                        />
                        <div className="col-span-2">
                            <TextareaField
                                label="Keterangan"
                                name="keterangan"
                                placeholder="Masukkan keterangan"
                                value={data.keterangan}
                                setValue={(value) => setData('keterangan', value)}
                                error={error.keterangan}
                            />
                        </div>
                        <ToggleField
                            label="Status"
                            name="status"
                            checked={data.status}
                            onChange={(checked) => setData('status', checked)}
                            error={error.status}
                        />
                    </div>
                    <div className="mt-4 flex justify-end gap-2">
                        <Button variant="secondary" onClick={() => onOpenChange(false)}>
                            Batal
                        </Button>
                        <Button variant="primary" type="submit" onClick={() => console.log('Form submitted')}>
                            Simpan
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default AddModal;
