import { ComboboxField } from '@/components/shared/combobox-field';
import { Field } from '@/components/shared/field';
import { SelectOption } from '@/components/shared/filter-select-input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Table, TableBody, TableCard, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { PageProps } from '@/types';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { Kampus } from '@/types/master-data/kampus';
import { Kelompok } from '@/types/master-data/kelompok';
import { Errors, KegiatanResponse } from '@/types/prodi/kegiatan-akademik/kegiatan';
import { ProdiKelompok } from '@/types/prodi/kegiatan-akademik/kelompok';
import { Presensi } from '@/types/prodi/kegiatan-akademik/presensi';
import { router, useForm, usePage } from '@inertiajs/react';
import axios from 'axios';
import { Mars, Venus } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface FiltersState {
    tahun_id: string;
    kegiatan_id: string;
    kampus_id: string;
    kelompok_id: string;
}

interface FilterConfig {
    id: keyof FiltersState;
    label: string;
    placeholder: string;
    options: SelectOption[];
}

interface IndexProps extends PageProps {
    tahun_id: TahunAkademik[];
    kampus_id: Kampus[];
    kegiatan_id: KegiatanResponse[];
    setup_kelompok: Kelompok[];
    presensi: { data: Presensi[] };
}

const Section1 = () => {
    const { presensi, tahun_id, kampus_id, kegiatan_id } = usePage<IndexProps>().props;
    const [open, setOpen] = useState(false);

    const searchParams = new URLSearchParams(window.location.search);
    const [filters, setFilters] = useState<FiltersState>({
        tahun_id: searchParams.get('tahun_id') || '',
        kegiatan_id: searchParams.get('kegiatan_id') || '',
        kampus_id: searchParams.get('kampus_id') || '',
        kelompok_id: searchParams.get('kelompok_id') || '',
    });

    const [kelompok_id, setKelompok_id] = useState<ProdiKelompok[]>([]);

    const result = kelompok_id.find((kelompok) => kelompok.id.toString() === filters.kelompok_id);
    // Helper function untuk mengambil current URL params
    const getCurrentUrlParams = () => new URLSearchParams(window.location.search);
    const updateUrlWithFilters = (newFilters: Record<string, string>) => {
        const currentParams = getCurrentUrlParams();

        // Update params dengan filter baru
        Object.entries(newFilters).forEach(([key, value]) => {
            if (value && value !== '') {
                currentParams.set(key, value);
            } else {
                currentParams.delete(key);
            }
        });

        return Object.fromEntries(currentParams);
    };
    const handleFilterChange = (filterName: keyof typeof filters, value: string) => {
        setFilters((prevFilters) => ({
            ...prevFilters,
            [filterName]: value,
        }));

        const nextFilters = {
            ...filters,
            [filterName]: value,
        };

        if (nextFilters.kampus_id !== '' && nextFilters.kegiatan_id !== '') {
            axios
                .get(route('prodi.kegiatan-akademik.kelompok.filter'), {
                    params: {
                        tahun_id: nextFilters.tahun_id,
                        kegiatan_id: nextFilters.kegiatan_id,
                        kampus_id: nextFilters.kampus_id,
                    },
                })
                .then((response) => {
                    setKelompok_id(response.data.data);
                });
        }

        if (filterName === 'kelompok_id') {
            localStorage.setItem('kelompok_id', nextFilters.kelompok_id);
            setData('kegiatan_kelompok_id', nextFilters.kelompok_id);
        }
        const urlParams = updateUrlWithFilters({ [filterName]: value });

        router.get(window.location.pathname, urlParams, {
            preserveState: true,
            replace: true,
        });
    };

    const filterConfigs: FilterConfig[] = [
        {
            id: 'tahun_id',
            label: 'Tahun Akademik',
            placeholder: 'Pilih Tahun Akademik',
            options: tahun_id.map((tahun) => ({
                value: tahun.id.toString(),
                label: tahun.nama_tahun_akademik,
            })),
        },
        {
            id: 'kegiatan_id',
            label: 'Kegiatan',
            placeholder: 'Pilih Kegiatan',
            options: kegiatan_id.map((kegiatan) => ({
                value: kegiatan.id.toString(),
                label: kegiatan.nama,
            })),
        },
        {
            id: 'kampus_id',
            label: 'Kampus',
            placeholder: 'Pilih Kampus',
            options: kampus_id.map((kampus) => ({
                value: kampus.id.toString(),
                label: `${kampus.kode} - ${kampus.nama}`,
            })),
        },
        {
            id: 'kelompok_id',
            label: 'Kelompok',
            placeholder: 'Pilih Kelompok',
            options: kelompok_id.map((kelompok) => ({
                value: kelompok.id.toString(),
                label: `${kelompok.nama}`,
            })),
        },
    ];

    const [selected, setSelected] = useState<string[]>([]);

    const handleSelect = (studentId: string) => {
        setSelected((prev) => (prev.includes(studentId) ? prev.filter((id) => id !== studentId) : [...prev, studentId]));
    };

    const handleSelectAll = () => {
        if (selected.length === presensi.data.length) {
            setSelected([]);
        } else {
            setSelected(presensi.data.map((s) => s.id));
        }
    };

    const { data, setData, reset, errors, post } = useForm({
        kegiatan_kelompok_id: '',
        peserta_id: '',
        nama: '',
        sebagai: '',
        whatsapp: '',
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const options = {
            onSuccess: () => {
                toast.success('Kegiatan berhasil disimpan');
                reset();
            },
            onError: (errors: Errors) => {
                toast.error('Terjadi kesalahan saat menyimpan kegiatan', {
                    description: errors[Object.keys(errors)[0]],
                });
            },
            preserveScroll: true,
        };

        // if (filters.kelompok_id) {
        post(route('prodi.kegiatan-akademik.presensi.store'), options);
        // }
    };

    const handleAlokasi = async () => {
        if (selected.length === 0) {
            toast.error('Pilih Data Terlebih Dulu');
            return;
        }
        const kelompok_id = localStorage.getItem('kelompok_id');

        try {
            await axios.post(route('prodi.kegiatan-akademik.kelompok.dialokasi-mahasiswa'), { data: selected, kelompok_id });

            // Refresh halaman dengan mempertahankan semua parameter URL
            const currentParams = Object.fromEntries(getCurrentUrlParams());

            router.get(window.location.pathname, currentParams, {
                preserveState: true,
                replace: true,
            });
            toast.success('Berhasil dialokasikan ke mahasiswa');
        } catch (error) {
            console.error('Error during allocation:', error);
            toast.error('Gagal dialokasikan ke mahasiswa');
        }
    };

    return (
        <div className="relative rounded-md shadow">
            <h2 className="rounded-t-md bg-blue-500 p-4 text-lg font-semibold text-white">Kelas</h2>
            <div className="flex flex-col space-y-4 p-4">
                {filterConfigs.map((filter) => (
                    <ComboboxField
                        key={filter.id}
                        label={filter.label}
                        placeholder={filter.placeholder}
                        options={filter.options}
                        value={filters[filter.id]}
                        onChange={(value) => handleFilterChange(filter.id, value)}
                        searchPlaceholder={`Cari ${filter.label.toLowerCase()}...`}
                        emptyMessage={` ${filter.label.toLowerCase()} Tidak ditemukan`}
                    />
                ))}
                <div className="grid grid-cols-2">
                    <div className="flex items-center justify-between border-r pr-4">
                        <span>Kapasitas Min</span>
                        <span>{result?.kapasitas_min}</span>
                    </div>
                    <div className="flex items-center justify-between pl-4">
                        <span>Kapasitas Maksimum</span>
                        <span>{result?.kapasitas_max}</span>
                    </div>
                </div>

                <TableCard>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="px-2 text-center">
                                    <div className="px-4">
                                        <Checkbox
                                            checked={selected.length === presensi.data.length}
                                            onCheckedChange={handleSelectAll}
                                            className="h-5 w-5"
                                        />
                                    </div>
                                </TableHead>
                                <TableHead>Mahasiswa di Kelompok ini</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {presensi.data.length > 0 ? (
                                presensi.data.map((item, idx) => (
                                    <TableRow key={`presensi-${idx}`}>
                                        <TableCell className="text-center font-medium">
                                            <Checkbox
                                                checked={selected.includes(item.id)}
                                                onCheckedChange={() => handleSelect(item.id)}
                                                className="h-5 w-5"
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-start justify-start space-x-2">
                                                <div className="text-base font-medium">{item.nama}</div>
                                                <Venus size={16} />
                                                <Mars size={16} />
                                                <span className="text-xs">
                                                    {item.nama} - {item.sebagai} - Peserta
                                                </span>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={2} className="text-center">
                                        Tidak ada presensi
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                        <TableFooter>
                            <TableRow>
                                <TableCell className="text-center">
                                    <Checkbox className="h-5 w-5" />
                                </TableCell>
                                <TableCell className="text-center">
                                    <Button onClick={handleAlokasi}>Dealokasi mahasiswa yang Dicek</Button>
                                </TableCell>
                            </TableRow>
                        </TableFooter>
                    </Table>
                </TableCard>

                <div className="my-4">
                    <Button variant="outline" onClick={() => setOpen(!open)}>
                        Tambah Pembicara/Umum
                    </Button>
                </div>
                <div className={cn('rounded-md border p-4', !open && 'hidden')}>
                    <h2 className="text-lg font-medium">Khusus Pembicara / Tamu</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-4 flex flex-col gap-3">
                            <Field
                                label="NIK/NPM/NIDN"
                                name="peserta_id"
                                value={data.peserta_id}
                                setValue={(value) => setData('peserta_id', value)}
                                error={errors.peserta_id}
                                placeholder="Masukkan NIK/NPM/NIDN"
                            />
                            <Field
                                label="Nama"
                                name="nama"
                                value={data.nama}
                                setValue={(value) => setData('nama', value)}
                                error={errors.nama}
                                placeholder="Masukkan Nama"
                            />
                            <Field
                                label="Sebagai"
                                name="sebagai"
                                value={data.sebagai}
                                setValue={(value) => setData('sebagai', value)}
                                error={errors.sebagai}
                                placeholder="Masukkan Sebagai"
                            />
                            <Field
                                label="WA"
                                name="wa"
                                value={data.whatsapp}
                                setValue={(value) => setData('whatsapp', value)}
                                error={errors.whatsapp}
                                placeholder="Masukkan Nomor WA"
                            />
                        </div>
                        <div className="flex justify-center">
                            <Button type="submit" className="bg-blue-500 text-white hover:bg-blue-600">
                                Tambah
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Section1;
