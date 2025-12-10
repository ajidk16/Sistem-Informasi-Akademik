import { ComboboxField } from '@/components/shared/combobox-field';
import { SelectOption } from '@/components/shared/filter-select-input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Table, TableBody, TableCard, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table';

import { PageProps } from '@/types';
import { Mahasiswa } from '@/types/mahasiswa/mahasiswa';
import { Kampus } from '@/types/master-data/kampus';
import { Kelompok } from '@/types/master-data/kelompok';
import { Prodi } from '@/types/master-data/prodi';
import { router, usePage } from '@inertiajs/react';
import axios from 'axios';
import { useState } from 'react';
import { toast } from 'sonner';

interface FiltersState {
    tahun_akademik_id: string;
    kegiatan_id: string;
    prodi_id: string;
    kampus_id: string;
    jenis_kelamin: string;
}

interface FilterConfig {
    id: keyof FiltersState;
    label: string;
    placeholder: string;
    options: SelectOption[];
}
interface IndexProps extends PageProps {
    kampus_id: Kampus[];
    prodi: Prodi[];
    setup_kelompok: Kelompok[];
    mahasiswa: { data: Mahasiswa[] };
}

const Section2 = () => {
    const { mahasiswa, kampus_id, prodi } = usePage<IndexProps>().props;

    // Helper function untuk mengambil current URL params
    const getCurrentUrlParams = () => new URLSearchParams(window.location.search);

    // Helper function untuk update URL dengan mempertahankan params lain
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

    const [filters, setFilters] = useState({
        tahun_akademik_id: new URLSearchParams(window.location.search).get('tahun_akademik_id') ?? '',
        kegiatan_id: new URLSearchParams(window.location.search).get('kegiatan_id') ?? '',
        kampus_id: new URLSearchParams(window.location.search).get('kampus_id') ?? '',
        prodi_id: new URLSearchParams(window.location.search).get('prodi_id') ?? '',
        jenis_kelamin: new URLSearchParams(window.location.search).get('jenis_kelamin') ?? '',
        tahun_id: new URLSearchParams(window.location.search).get('tahun_id') ?? '',
        kelompok_id: new URLSearchParams(window.location.search).get('kelompok_id') ?? '',
    });

    const handleFilterChange = (filterName: keyof typeof filters, value: string) => {
        const updatedFilters = { ...filters, [filterName]: value };
        setFilters(updatedFilters);

        // Gunakan helper function untuk update URL
        const urlParams = updateUrlWithFilters({ [filterName]: value });

        router.get(window.location.pathname, urlParams, {
            preserveState: true,
            replace: true,
        });
    };

    const currentYear = new Date().getFullYear();
    const tahunOptions: SelectOption[] = Array.from({ length: 10 }, (_, i) => {
        const year = currentYear - i;
        return { value: String(year), label: String(year) };
    });

    const fiterconfigs: FilterConfig[] = [
        {
            id: 'tahun_akademik_id',
            label: 'Tahun angkatan',
            placeholder: 'Pilih Tahun angkatan',
            options: tahunOptions,
        },
        {
            id: 'kampus_id',
            label: 'Filter Kampus',
            placeholder: 'Pilih Kampus',
            options: kampus_id.map((kampus) => ({
                value: kampus.id.toString(),
                label: `${kampus.kode} - ${kampus.nama}`,
            })),
        },
        {
            id: 'prodi_id',
            label: 'Prodi',
            placeholder: 'Pilih prodi',
            options: prodi.map((prodi) => ({
                value: prodi.id.toString(),
                label: prodi.nama_prodi,
            })),
        },
        {
            id: 'jenis_kelamin',
            label: 'Jenis Kelamin',
            placeholder: 'Pilih Jenis Kelamin',
            options: [
                { value: 'L', label: 'Laki-laki' },
                { value: 'P', label: 'Perempuan' },
            ],
        },
    ];

    const [selected, setSelected] = useState<string[]>([]);

    const handleSelect = (studentId: string) => {
        setSelected((prev) => (prev.includes(studentId) ? prev.filter((id) => id !== studentId) : [...prev, studentId]));
    };

    const handleSelectAll = () => {
        if (selected.length === mahasiswa.data.length) {
            setSelected([]);
        } else {
            setSelected(mahasiswa.data.map((s) => s.id));
        }
    };

    const handleAlokasi = async () => {
          if (selected.length === 0){
                toast.error('Pilih Data Terlebih Dulu');
                return;
            };
        const kelompok_id = localStorage.getItem('kelompok_id');

        try {
            await axios.post(route('prodi.kegiatan-akademik.kelompok.dialokasi-presensi'), { data: selected, kelompok_id });

            // Refresh halaman dengan mempertahankan semua parameter URL
            const currentParams = Object.fromEntries(getCurrentUrlParams());

            router.get(window.location.pathname, currentParams, {
                preserveState: true,
                replace: true,
            });
            toast.success('Berhasil dialokasikan ke kelompok');
        } catch (error) {
            console.error('Error during allocation:', error);
            toast.error('Gagal dialokasikan ke kelompok');
        }
    };


    return (
        <div className="relative rounded-md shadow">
            <h2 className="rounded-t-md bg-green-500 p-4 text-lg font-semibold text-white">Mahasiswa</h2>
            <div className="flex flex-col space-y-4 p-4">
                {fiterconfigs.map((item) => (
                    <ComboboxField
                        key={item.id}
                        options={item.options}
                        label={item.label}
                        value={filters[item.id]}
                        placeholder={item.placeholder}
                        onChange={(value) => handleFilterChange(item.id, value)}
                    />
                ))}

                <RadioGroup defaultValue="comfortable" className="flex items-center gap-4">
                    {[
                        { id: 'nilai', label: 'Berdasarkan Nilai', value: 'default' },
                        { id: 'nama', label: 'Nama', value: 'comfortable' },
                    ].map(({ id, label, value }) => (
                        <div key={id} className="flex items-center gap-3">
                            <Label htmlFor={id}>{label}</Label>
                            <RadioGroupItem value={value} id={id} />
                        </div>
                    ))}
                </RadioGroup>

                <span className="text-xs italic">Jika data tidak ditemukan, mungkin sudah masuk di kelompok lain pada kegiatan yang sama</span>

                <TableCard>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="text-center">
                                    <div className="px-4">
                                        <Checkbox
                                            checked={selected.length === mahasiswa.data.length}
                                            onCheckedChange={handleSelectAll}
                                            className="h-5 w-5"
                                        />
                                    </div>
                                </TableHead>
                                <TableHead>No Mahasiswa</TableHead>
                                <TableHead>
                                    <div className="flex items-start justify-start space-x-1">
                                        <span>Nama</span>
                                        <span className="text-xs">Handphone</span>
                                    </div>
                                </TableHead>
                                <TableHead className="text-center">Prodi</TableHead>
                                <TableHead className="text-center">IPK</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {mahasiswa.data.map((mhs) => (
                                <TableRow key={`mahasiswa-${mhs.id}`}>
                                    <TableCell className="text-center font-medium">
                                        <Checkbox
                                            checked={selected.includes(mhs.id)}
                                            onCheckedChange={() => handleSelect(mhs.id)}
                                            className="h-5 w-5"
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-start justify-start space-x-2">
                                            <div className="text-base font-medium">{mhs.nim}</div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-start gap-0.5 text-base">
                                            {mhs.nama} <span className="text-xs">{mhs?.biodata?.whatsapp ?? '-'}</span>{' '}
                                        </div>
                                        <Avatar className="rounded-full">
                                            <AvatarImage src={mhs.foto === null ? 'https://github.com/evilrabbit.png' : mhs.foto} alt="@evilrabbit" />
                                            <AvatarFallback>ER</AvatarFallback>
                                        </Avatar>
                                    </TableCell>
                                    <TableCell>{mhs.prodi.kode_prodi}</TableCell>
                                    <TableCell>{mhs.ipk ?? '-'}</TableCell>
                                </TableRow>
                            ))}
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
            </div>
        </div>
    );
};

export default Section2;
