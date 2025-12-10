import { ComboboxField } from '@/components/shared/combobox-field';
import { Field } from '@/components/shared/field';
import { SelectOption } from '@/components/shared/filter-select-input';
import { ToggleField } from '@/components/shared/toggle-field';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { Kampus } from '@/types/master-data/kampus';
import { Errors, KegiatanResponse } from '@/types/prodi/kegiatan-akademik/kegiatan';
import { useForm, usePage } from '@inertiajs/react';
import { LoaderIcon } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface FiltersState {
    tahun_id: string;
    kegiatan_id: string;
    kampus_id: string;
}

interface FilterConfig {
    id: keyof FiltersState;
    label: string;
    placeholder: string;
    options: SelectOption[];
}

interface AddModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    type?: string;
    editing?: KegiatanResponse;
}

type DataProps = {
    setup_tahun_akademik: TahunAkademik[];
    setup_kampus: Kampus[];
    setup_kegiatan_akademik: KegiatanResponse[];
};

const AddModal = ({ open, onOpenChange, type }: AddModalProps) => {
    const { setup_tahun_akademik, setup_kampus, setup_kegiatan_akademik } = usePage<DataProps>().props;

    const [filters, setFilters] = useState({
        tahun_id: '',
        kegiatan_id: '',
        kampus_id: '',
    });
    const {
        data,
        setData,
        post,
        // put,
        reset,
        processing,
        errors: _errors,
    } = useForm({
        kegiatan_id: '',
        kampus_id: '',
        tahun_id: '',
        nama: '',
        kapasitas_max: '',
        kapasitas_min: '',
        status: false as boolean,
    });

    const error: Errors = _errors;
    const handleFilterChange = (filterName: keyof typeof filters, value: string) => {
        setData(filterName, value);
        setFilters((prevFilters) => ({
            ...prevFilters,
            [filterName]: value,
        }));
    };
    const filterConfigs: FilterConfig[] = [
        {
            id: 'tahun_id',
            label: 'Tahun Akademik',
            placeholder: 'Pilih Tahun Akademik',
            options: setup_tahun_akademik.map((tahun) => ({
                value: tahun.id.toString(),
                label: tahun.nama_tahun_akademik,
            })),
        },

        {
            id: 'kampus_id',
            label: 'Kampus',
            placeholder: 'Pilih Kampus',
            options: setup_kampus.map((kampus) => ({
                value: kampus.id.toString(),
                label: `${kampus.kode} - ${kampus.nama}`,
            })),
        },
        {
            id: 'kegiatan_id',
            label: 'Kegiatan',
            placeholder: 'Pilih Kegiatan',
            options: setup_kegiatan_akademik.map((kegiatan) => ({
                value: kegiatan.id.toString(),
                label: kegiatan.nama,
            })),
        },
    ];

    const onHandleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const options = {
            onSuccess: () => {
                toast.success('Kelompok berhasil ditambahkan');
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
        post(route('prodi.kegiatan-akademik.kelompok.store'), options);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange} modal={false}>
            <DialogContent className="md:max-w-3xl">
                <DialogHeader>
                    <DialogTitle>Tambah Kelompok Mahasiswa</DialogTitle>
                </DialogHeader>
                <form onSubmit={onHandleSubmit}>
                    <div className="mb-3 grid grid-cols-1 gap-4 md:grid-cols-1">
                        {filterConfigs.map((filter) => (
                            <ComboboxField
                                key={filter.id}
                                label={filter.label}
                                placeholder={filter.placeholder}
                                error={_errors[filter.id]}
                                options={filter.options}
                                value={filters[filter.id]}
                                onChange={(value) => handleFilterChange(filter.id, value)}
                                searchPlaceholder={`Cari ${filter.label.toLowerCase()}...`}
                                emptyMessage={` ${filter.label.toLowerCase()} Tidak ditemukan`}
                            />
                        ))}
                    </div>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <Field
                            label="Nama Kelompok"
                            name="nama"
                            type="text"
                            placeholder="Masukkan nama Kampus"
                            value={data.nama}
                            setValue={(value) => setData('nama', value)}
                            error={error.nama}
                        />
                        <Field
                            label="Kapasitas Min"
                            name="kapasitas_min"
                            type="text"
                            placeholder="Masukkan Kapasitas Min"
                            value={data.kapasitas_min}
                            setValue={(value) => setData('kapasitas_min', value)}
                            error={error.kapasitas_min}
                        />
                        <Field
                            label="Kapasitas Max"
                            name="kapasitas_max"
                            type="text"
                            placeholder="Masukkan kapasitas Max"
                            value={data.kapasitas_max}
                            setValue={(value) => setData('kapasitas_max', value)}
                            error={error.kapasitas_max}
                        />

                        <ToggleField
                            label="Status"
                            name="status"
                            checked={data.status}
                            onChange={(checked) => setData('status', checked)}
                            error={error.status}
                        />
                    </div>
                    <div className="mt-4 flex gap-3">
                        <Button variant="outline" type="button" onClick={() => onOpenChange(false)}>
                            Batal
                        </Button>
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
