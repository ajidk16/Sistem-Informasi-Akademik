import { Field } from '@/components/shared/field';
import { FilterSelectInput } from '@/components/shared/filter-select-input';
import { MultipleCheckbox } from '@/components/shared/multiple-checkbox';
import { ToggleField } from '@/components/shared/toggle-field';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { PmbGradeDto } from '@/types/kapmb/pmb-grade';
import { StatusAwalDto } from '@/types/kapmb/setup-pmb/status-awal';
import { BipotFormData, DetailBipotMahasiswa } from '@/types/master-data/biaya/biaya-potongan-mahasiswa';
import { Kelompok } from '@/types/master-data/kelompok';
import { Saat } from '@/types/master-data/referensi/saat';
import { StatusMahasiswa } from '@/types/master-data/referensi/status-mahasiswa';
import { showSwal } from '@/utils';
import { useForm, usePage } from '@inertiajs/react';
import axios from 'axios';
import { LoaderCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

type BipotDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    editing?: DetailBipotMahasiswa;
    type?: string;
};

type ListProps = {
    setup_status_awal: StatusAwalDto[];
    setup_pmb_grade: PmbGradeDto[];
    setup_kelompok: Kelompok[];
    setup_saat: Saat[];
    setup_status_mahasiswa: StatusMahasiswa[];
    id: string;
};

const BipotDialog = ({ open, onOpenChange, editing, type }: BipotDialogProps) => {
    const [bipotOptions, setBipotOptions] = useState<Array<{ value: string; label: string }>>([]);

    const { setup_status_awal, setup_pmb_grade, setup_kelompok, setup_saat, id, setup_status_mahasiswa } = usePage<ListProps>().props;

    console.log('editing', editing);

    const {
        data,
        setData,
        post,
        processing,
        reset,
        transform,
        errors: _errors,
    } = useForm<BipotFormData>({
        id: editing?.id || '',
        m_biaya_potongan_id: '',
        m_biaya_potongan_mahasiswa_id: id,
        tambahan_nama: '',
        jenis: '0',
        prioritas: 0,
        jumlah: 0,
        nominal: 0,
        kali_sesi: 0,
        per_sesi: 0,
        mulai_sesi: 0,
        otomatis: false,
        per_matakuliah: false,
        konversi: false,
        per_sks: false,
        per_lab: false,
        remedial: false,
        praktek_kerja: false,
        semester_pendek: false,
        saat_id: '',
        grade_nilai: false,
        grade_ipk: false,
        status_kelompok: false,
        status: false,
        script: false,
        script_text: '',
        status_awal_id: [],
        status_mahasiswa_id: [],
        status_potongan_id: [],
        status_kelompok_id: [],
        grade_nilai_id: [],
    });

    useEffect(() => {
        if (type === 'edit' && editing) {
            setData({
                id: editing.id,
                m_biaya_potongan_id: String(editing.m_biaya_potongan_id),
                m_biaya_potongan_mahasiswa_id: editing.m_biaya_potongan_mahasiswa_id,
                tambahan_nama: editing.tambahan_nama || '',
                jenis: editing.jenis || '0',
                prioritas: editing.prioritas || 0,
                jumlah: editing.jumlah || 0,
                nominal: editing.nominal || 0,
                kali_sesi: editing.kali_sesi || 0,
                per_sesi: editing.per_sesi || 0,
                mulai_sesi: editing.mulai_sesi || 0,
                otomatis: editing.otomatis || false,
                per_matakuliah: editing.per_matakuliah || false,
                konversi: editing.konversi || false,
                per_sks: editing.per_sks || false,
                per_lab: editing.per_lab || false,
                remedial: editing.remedial || false,
                praktek_kerja: editing.praktek_kerja || false,
                semester_pendek: editing.semester_pendek || false,
                saat_id: String(editing.saat_id) || '',
                grade_nilai: editing.grade_nilai || false,
                grade_ipk: editing.grade_ipk || false,
                status_kelompok: editing.status_kelompok || false,
                status: editing.status || false,
                script: editing.script || false,
                script_text: editing.script_text || '',
                status_awal_id: editing?.status_awal_id?.split('.') || [],
                status_mahasiswa_id: editing?.status_mahasiswa_id?.split('.') || [],
                status_potongan_id: editing?.status_potongan_id?.split('') || [],
                status_kelompok_id: editing?.status_kelompok_id?.split('.') || [],
                grade_nilai_id: editing?.grade_nilai_id?.split('.') || [],
            });
        } else {
            reset();
        }
    }, [editing, type, reset, setData]);

    const handleProductChange = async (jenis: string) => {
        try {
            const response = await axios.get(route('master-data.biaya-potongan.biaya.biaya', jenis));

            const options = response.data.map((item: { id: number; nama: string }) => ({
                value: item.id.toString(),
                label: item.nama,
            }));

            setBipotOptions(options);
        } catch (error) {
            console.error(error);
            setBipotOptions([]);
        }
    };

    const storeData = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();


        // return;

        transform((data) => ({
            ...data,
            _method: type === 'edit' ? 'put' : 'post',
        }));

        const url =
            type === 'edit'
                ? route('master-data.biaya-potongan.mahasiswa-detail.update', data.id)
                : route('master-data.biaya-potongan.mahasiswa-detail.store');

        post(url, {
            onSuccess: () => {
                onOpenChange(false);

                showSwal({
                    title: 'Success!',
                    text: `Data ${type === 'edit' ? 'updated' : 'created'} successfully!`,
                    icon: 'success',
                    showConfirmButton: false,
                    timer: 1500,
                });
                reset();
            },
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-3xl">
                <DialogHeader>
                    <DialogTitle>Tambah Bipot</DialogTitle>
                </DialogHeader>
                <ScrollArea className="max-h-[75svh] overflow-hidden">
                    <form onSubmit={storeData}>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <Field
                                label="Prioritas Pembayaran"
                                name="prioritas"
                                type="number"
                                placeholder="Masukkan prioritas pembayaran"
                                value={data.prioritas}
                                setValue={(value) => setData('prioritas', Number(value))}
                                error={_errors.prioritas}
                            />
                            <FilterSelectInput
                                label="Jenis"
                                name="jenis"
                                placeholder="Pilih jenis"
                                options={[
                                    { value: '0', label: 'Potongan' },
                                    { value: '1', label: 'Biaya' },
                                ]}
                                value={data.jenis}
                                onChange={(value) => {
                                    setData('jenis', value);
                                    handleProductChange(value);
                                }}
                                error={_errors.jenis}
                            />

                            <FilterSelectInput
                                label="bipot"
                                name="m_biaya_potongan_id"
                                placeholder="Pilih nama bipot"
                                options={bipotOptions}
                                value={data.m_biaya_potongan_id}
                                onChange={(value) => setData('m_biaya_potongan_id', value)}
                                error={_errors.m_biaya_potongan_id}
                            />
                            <Field
                                label="Tambahan Nama"
                                name="tambahan_nama"
                                type="text"
                                placeholder="Masukkan tambahan nama"
                                value={data.tambahan_nama}
                                setValue={(value) => setData('tambahan_nama', value)}
                                error={_errors.tambahan_nama}
                            />
                            <Field
                                label="Sebesar Rp."
                                name="besar"
                                type="number"
                                placeholder="Masukkan jumlah besar"
                                value={data.jumlah}
                                setValue={(value) => setData('jumlah', Number(value))}
                                error={_errors.jumlah}
                            />
                            <Field
                                label="Jumlah"
                                name="jumlah"
                                type="number"
                                placeholder="Masukkan jumlah"
                                value={data.nominal}
                                setValue={(value) => setData('nominal', Number(value))}
                                error={_errors.nominal}
                            />
                            <Field
                                label="Kali Sesi"
                                name="kali_sesi"
                                type="number"
                                placeholder="Masukkan kali sesi"
                                value={data.kali_sesi}
                                setValue={(value) => setData('kali_sesi', Number(value))}
                                error={_errors.kali_sesi}
                            />
                            <Field
                                label="Berapa Kali Per Sesi/Semester"
                                name="per_sesi"
                                type="number"
                                placeholder="Masukkan berapa kali per sesi"
                                value={data.per_sesi}
                                setValue={(value) => setData('per_sesi', Number(value))}
                                error={_errors.per_sesi}
                            />
                            <Field
                                label="Mulai Sesi/Semester keberapa"
                                name="mulai_sesi"
                                type="number"
                                placeholder="Masukkan mulai sesi/semester keberapa"
                                value={data.mulai_sesi}
                                setValue={(value) => setData('mulai_sesi', Number(value))}
                                error={_errors.mulai_sesi}
                            />
                            <div className="flex items-start gap-5">
                                <ToggleField
                                    label="Dikenakan Otomatis"
                                    name="dikenakan_otomatis"
                                    checked={data.otomatis}
                                    onChange={() => setData('otomatis', !data.otomatis)}
                                    error={_errors.otomatis}
                                />
                                <ToggleField
                                    label="Dikenakan Per Mata Kuliah?"
                                    name="dikenakan_per_mk"
                                    checked={data.per_matakuliah}
                                    onChange={() => setData('per_matakuliah', !data.per_matakuliah)}
                                    error={_errors.per_matakuliah}
                                />
                            </div>
                            <div className="flex items-start gap-5">
                                <ToggleField
                                    label="Dikenakan Per Lab/Responsive?"
                                    name="dikenakan_per_lab"
                                    checked={data.per_lab}
                                    onChange={() => setData('per_lab', !data.per_lab)}
                                    error={_errors.per_lab}
                                />
                                <ToggleField
                                    label="Grade IPK"
                                    name="grade_ipk"
                                    checked={data.grade_ipk}
                                    onChange={() => setData('grade_ipk', !data.grade_ipk)}
                                    error={_errors.grade_ipk}
                                />
                            </div>
                            <div className="flex items-start gap-5">
                                <ToggleField
                                    label="Dikenakan per Remedial?"
                                    name="dikenakan_per_remedial"
                                    checked={data.remedial}
                                    onChange={() => setData('remedial', !data.remedial)}
                                    error={_errors.remedial}
                                />
                                <ToggleField
                                    label="Dikenakan per Praketek kerja?"
                                    name="dikenakan_per_praketek"
                                    checked={data.praktek_kerja}
                                    onChange={() => setData('praktek_kerja', !data.praktek_kerja)}
                                    error={_errors.praktek_kerja}
                                />
                            </div>
                            <div className="flex items-start gap-5">
                                <ToggleField
                                    label="Dikenakan per SKS?"
                                    name="dikenakan_per_sks"
                                    checked={data.per_sks}
                                    onChange={() => setData('per_sks', !data.per_sks)}
                                    error={_errors.per_sks}
                                />
                                <ToggleField
                                    label="Dikenakan per Semester pendek?"
                                    name="semester_pendek"
                                    checked={data.semester_pendek}
                                    onChange={() => setData('semester_pendek', !data.semester_pendek)}
                                    error={_errors.semester_pendek}
                                />
                            </div>
                            <FilterSelectInput
                                label="Dikenakan saat?"
                                name="saat_id"
                                placeholder="Pilih saat dikenakan"
                                options={setup_saat.map((saat) => ({
                                    value: saat.id.toString(),
                                    label: saat.nama,
                                }))}
                                value={data.saat_id}
                                onChange={(value) => setData('saat_id', value)}
                                error={_errors.saat_id}
                            />
                            <MultipleCheckbox
                                label="Status Awal"
                                options={setup_status_awal.map((status) => ({
                                    id: status.kode,
                                    label: status.nama,
                                }))}
                                value={data.status_awal_id}
                                onValueChange={(value) => setData('status_awal_id', Array.from(new Set(value)))}
                                error={_errors.status_awal_id}
                            />

                            <MultipleCheckbox
                                label="Status Mahasiswa"
                                options={setup_status_mahasiswa.map((status) => ({
                                    id: status.kode,
                                    label: `${status.kode} - ${status.nama}`,
                                }))}
                                value={data.status_mahasiswa_id}
                                onValueChange={(value) => setData('status_mahasiswa_id', Array.from(new Set(value)))}
                                error={_errors.status_mahasiswa_id}
                            />
                            <MultipleCheckbox
                                label="Status Kelompok"
                                options={setup_kelompok.map((kelompok) => ({
                                    id: kelompok.kode,
                                    label: `${kelompok.kode} - ${kelompok.nama}`,
                                }))}
                                value={data.status_kelompok_id}
                                onValueChange={(value) => setData('status_kelompok_id', Array.from(new Set(value)))}
                                error={_errors.status_kelompok_id}
                            />
                            <MultipleCheckbox
                                label="Status USM"
                                options={setup_pmb_grade.map((item) => ({
                                    id: item.grade,
                                    label: item.grade,
                                }))}
                                value={data.grade_nilai_id}
                                onValueChange={(value) => setData('grade_nilai_id', Array.from(new Set(value)))}
                                error={_errors.grade_nilai_id}
                            />
                            <ToggleField
                                label="Status"
                                name="status"
                                checked={data.status}
                                onChange={() => setData('status', !data.status)}
                                error={_errors.status}
                            />
                        </div>
                        <div className="flex justify-end gap-2">
                            <Button variant="outline" onClick={() => onOpenChange(false)}>
                                Batal
                            </Button>
                            <Button type="submit" disabled={processing}>
                                {processing ? <LoaderCircle className="animate-spin" /> : ''} Simpan Data
                            </Button>
                        </div>
                    </form>
                </ScrollArea>
            </DialogContent>
        </Dialog>
    );
};

export default BipotDialog;
