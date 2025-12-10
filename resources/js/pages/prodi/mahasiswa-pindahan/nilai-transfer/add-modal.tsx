import { Field } from '@/components/shared/field';
import { FilterSelectInput } from '@/components/shared/filter-select-input';
import TextareaField from '@/components/shared/textarea-field';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader } from '@/components/ui/dialog';
import { useForm } from '@inertiajs/react';

interface AddModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

type Errors = Record<string, string>;

type FormData = {
    tahun_akademik: string;
    matkul_id: string;
    nilai: string;
    catatan: string;
    kode_mk: string;
    nama_mk: string;
    sks_asal: string;
    grade_asal: string;
};

const AddModal = ({ open, onOpenChange }: AddModalProps) => {
    const {
        data,
        setData,
        errors: _errors,
    } = useForm<FormData>({
        tahun_akademik: '',
        matkul_id: '',
        nilai: '',
        catatan: '',
        kode_mk: '',
        nama_mk: '',
        sks_asal: '',
        grade_asal: '',
    });

    const error: Errors = _errors;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="md:max-w-xl">
                <DialogHeader>Tambah Matakuliah Konversi</DialogHeader>
                <form>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <FilterSelectInput
                            label="Tahun Akademik"
                            name="tahun_akademik"
                            placeholder="Pilih tahun akademik"
                            options={[]}
                            onChange={(value) => setData('tahun_akademik', value)}
                            value={data.tahun_akademik}
                        />
                        <FilterSelectInput
                            label="Mata Kuliah"
                            name="matkul_id"
                            placeholder="Pilih mata kuliah"
                            options={[
                                { value: 'kuliah', label: 'Kuliah' },
                                { value: 'praktikum', label: 'Praktikum' },
                                { value: 'seminar', label: 'Seminar' },
                            ]}
                            onChange={(value) => setData('matkul_id', value)}
                            value={data.matkul_id}
                        />
                        <div className="col-span-2">
                            <FilterSelectInput
                                label="Nilai"
                                name="nilai"
                                placeholder="Pilih nilai"
                                options={[
                                    { value: 'A', label: 'A' },
                                    { value: 'B', label: 'B' },
                                    { value: 'C', label: 'C' },
                                ]}
                                onChange={(value) => setData('matkul_id', value)}
                                value={data.matkul_id}
                            />
                        </div>
                        <div className="col-span-2">
                            <h3 className="font-semibold">Matakuliah Asal</h3>
                            <p className="text-sm text-muted-foreground">Masukkan informasi matakuliah asal yang akan dikonversi.</p>
                        </div>
                        <Field
                            label="Kode MK Asal"
                            name="kode_mk"
                            type="text"
                            placeholder="Masukkan kode MK asal"
                            value={data.kode_mk}
                            setValue={(value) => setData('kode_mk', value)}
                            error={error.kode_mk}
                        />
                        <Field
                            label="Nama MK Asal"
                            name="nama_mk"
                            type="text"
                            placeholder="Masukkan nama MK asal"
                            value={data.nama_mk}
                            setValue={(value) => setData('nama_mk', value)}
                            error={error.nama_mk}
                        />
                        <Field
                            label="SKS Asal"
                            name="sks_asal"
                            type="text"
                            placeholder="Masukkan SKS asal"
                            value={data.sks_asal}
                            setValue={(value) => setData('sks_asal', value)}
                            error={error.sks_asal}
                        />
                        <Field
                            label="Grade Asal"
                            name="grade_asal"
                            type="text"
                            placeholder="Masukkan grade asal"
                            value={data.grade_asal}
                            setValue={(value) => setData('grade_asal', value)}
                            error={error.grade_asal}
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
                        <Button variant="outline" type="button" onClick={() => onOpenChange(false)}>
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
