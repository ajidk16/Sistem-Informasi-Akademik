import { FilterSelectInput, SelectOption } from '@/components/shared/filter-select-input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PageProps } from '@/types';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { Kampus } from '@/types/master-data/kampus';
import { Prodi } from '@/types/master-data/prodi';
import { Program } from '@/types/master-data/program';
import { router, usePage } from '@inertiajs/react';
import { Mars, Venus } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import { Mahasiswa } from '@/types/mahasiswa/mahasiswa';
import { ComboboxField } from '@/components/shared/combobox-field';
import { toast } from 'sonner';
interface FiltersState {
    tahun_akademik_id: string;
    prodi_id: string;
    kampus_id: string;
    program_id: string;
    kelas_id: string;
}

export interface FilterConfig {
    id: keyof FiltersState;
    label: string;
    placeholder: string;
    options: SelectOption[];
}



// Data dummy berdasarkan gambar


export const GenderIcon = ({ gender }: { gender: 'L' | 'P' }) => {
    if (gender === 'L') {
        return <Mars className="h-4 w-4 text-blue-600" />;
    }
    return <Venus className="h-4 w-4 text-pink-600" />;
};

interface IndexProps extends PageProps {
    setup_tahun_akademik: TahunAkademik[];
    setup_kampus: Kampus[];
    setup_prodi: Prodi[];
    setup_program: Program[];
    kelas: {
        data: Mahasiswa[];
        current_page: number;
        last_page: number;
    };

}

const Section1 = () => {
    const { setup_kampus, setup_tahun_akademik,setup_prodi, setup_program,kelas } = usePage<IndexProps>().props;
    const [kelasOptions, setkelasOptions] = useState<Array<{ value: string; label: string }>>([]);
    const [filters, setFilters] = useState({
        tahun_akademik_id:  new URLSearchParams(window.location.search).get('tahun_akademik_id') || '',
        prodi_id:  new URLSearchParams(window.location.search).get('prodi_id') || '',
        kampus_id: new URLSearchParams(window.location.search).get('kampus_id') || '',
        program_id:  new URLSearchParams(window.location.search).get('program_id') || '',
        kelas_id:  new URLSearchParams(window.location.search).get('kelas_id') || localStorage.getItem('kelas_id') || '',
    });





    const [kapasitasMax, setKapasitasMax] = useState<string>('');

    const handleFilterChange = (filterName: keyof typeof filters, value: string) => {
        setFilters((prevFilters) => ({
            ...prevFilters,
            [filterName]: value,
        }));
        // Jika semua filter utama terisi, lakukan request filter kelas
        const nextFilters = {
            ...filters,
            [filterName]: value,
        };
        if (nextFilters.program_id && nextFilters.prodi_id && nextFilters.kampus_id && nextFilters.tahun_akademik_id ) {
            axios.get(route('baa.kelas.filter'), {
                params: {
                    program_id: nextFilters.program_id,
                    prodi_id: nextFilters.prodi_id,
                    kampus_id: nextFilters.kampus_id,
                    tahun_id: nextFilters.tahun_akademik_id,
                    kelas_id: nextFilters.kelas_id,
                }
            }).then(response => {
                const options  = response.data.data.map((item: { id: number; nama: string; kapasitas_max?: number }) => ({
                    value: item.id.toString(),
                    label: item.nama,
                    kapasitas_max: item.kapasitas_max,
                }));
                setkelasOptions(options);
                // Jika kelas_id sudah terpilih, update kapasitasMax
                if (nextFilters.kelas_id) {
                    const selected = options.find((opt: { value: string; label: string; kapasitas_max?: number })   => opt.value === nextFilters.kelas_id);
                    setKapasitasMax(selected?.kapasitas_max ? String(selected.kapasitas_max) : '');
                }
            });
        } else {
            setkelasOptions([]);
            setKapasitasMax('');
        }
        // Jika filter yang diubah adalah kelas_id, update kapasitasMax dan simpan ke localStorage
        if (filterName === 'kelas_id') {
            const selected = (kelasOptions as Array<{ value: string; label: string; kapasitas_max?: number }>).
                find((opt) => opt.value === value);
            setKapasitasMax(selected && typeof selected.kapasitas_max !== 'undefined' ? String(selected.kapasitas_max) : '');
            localStorage.setItem('kelas_id', value);
        }
    };

    const [selected, setSelected] = useState<string[]>([]); // State untuk menyimpan ID mahasiswa yang dipilih

    // Fungsi untuk menangani perubahan checkbox
    const handleSelect = (studentId: string) => {
        setSelected((prev) => (prev.includes(studentId) ? prev.filter((id) => id !== studentId) : [...prev, studentId]));
    };

    const handleSelectAll = () => {
        // Jika sudah terpilih semua, kosongkan. Jika belum, pilih semua.
        if (selected.length === kelas.data.length) {
            setSelected([]);
        } else {
            setSelected(kelas.data.map((s) => s.id));
        }
    };

    const filterConfigs: FilterConfig[] = [
        {
            id: 'tahun_akademik_id',
            label: 'th. Akad',
            placeholder: 'Pilih Tahun Akademik',
            options: setup_tahun_akademik.map((tahun) => ({
                value: tahun.id.toString(),
                label: `${tahun.tahun}`,
            })),
        },
        {
            id: 'kampus_id',
            label: 'Kampus',
            placeholder: 'Pilih Kampus',
            options: setup_kampus?.map((kampus) => ({
                value: kampus.id.toString(),
                label: kampus.nama,
            })),
        },
        {
            id: 'prodi_id',
            label: 'Prodi',
            placeholder: 'Pilih Prodi',
            options: setup_prodi?.map((prodi) => ({
                value: prodi.id.toString(),
                label: `${prodi.nama_prodi}`,
            })),
        },
        {
            id: 'program_id',
            label: 'Program',
            placeholder: 'Pilih Program',
            options: setup_program?.map((program) => ({
                value: program.id.toString(),
                label: `${program.nama}`,
            })),
        },
        { id: 'kelas_id', label: 'Kelas', placeholder: 'Pilih Kelas', options: kelasOptions },
    ];


    const handleFilterForm = useCallback(() => {
        // const params: {

        const searchParams = new URLSearchParams();
        Object.entries(filters).forEach(([key, val]) => {
            if (val && val !== '') {
                searchParams.set(key, val);
            }
        });

        router.get(window.location.pathname, Object.fromEntries(searchParams), {
            preserveState: true,
            replace: true,
        });
    }, [filters]);

    // Tambahkan handleAlokasiMahasiswa terpisah
   const handleAlokasiMahasiswa = async () => {
       if (selected.length === 0) return;
       try {
           await axios.post('/dashboard/baa/pembagian-kelas/alokasi', {
               mahasiswa_ids: selected,
           });
           handleFilterForm();
           toast.success('Berhasil dialokasikan!');
           setSelected([]);
       } catch (error: any) {
           const message = error.response?.data?.message || 'Gagal mengalokasikan mahasiswa!';
           toast.error(message);
       }
   };

    return (
        <div className="relative rounded-md shadow">
            <h2 className="rounded-t-md bg-blue-500 p-4 text-lg font-semibold text-white">Kelas</h2>
            <div className="flex flex-col space-y-4 p-4">
                <div className="grid grid-cols-2 gap-4">
                    {filterConfigs.map((filter) => (
                        <div className="mb-4" key={filter.id}>

                            {/* <FilterSelectInput
                                key={filter.id}
                                label={filter.label}
                                placeholder={filter.placeholder}
                                options={filter.options}
                                value={filters[filter.id]}
                                onChange={(value) => handleFilterChange(filter.id, value)}
                            /> */}
                             <ComboboxField
                                    key={filter.id}
                                    label={filter.label}
                                    placeholder={filter.placeholder}
                                    options={filter.options}
                                    value={filters[filter.id]}
                                    onChange={(value) => handleFilterChange(filter.id, value)}
                                    searchPlaceholder={ `Cari ${filter.label.toLowerCase()}...`}
                                    emptyMessage={ ` ${filter.label.toLowerCase()} Tidak ditemukan`}
                                />
                        </div>
                    ))}
                    <div className="flex flex-col items-start justify-start space-x-2 text-sm font-medium">
                        <span>Kapasitas Maksimum :</span>
                        <span>{kapasitasMax || '-'}</span>
                    </div>
                </div>

                <div className="mb-6">
                    <Button onClick={handleFilterForm}>Tampilkan</Button>
                </div>

                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[80%]">Mahasiswa di Kelas ini</TableHead>
                            <TableHead className="w-[20%] text-center">
                                <Checkbox checked={selected.length === kelas.data.length} onCheckedChange={handleSelectAll} aria-label="Pilih Semua" />
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {kelas.data.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={2} className="text-center text-muted-foreground">Tidak ada mahasiswa</TableCell>
                            </TableRow>
                        ) : (
                            kelas.data
                                .filter((student) => String(student.kelas_id) === String(localStorage.getItem('kelas_id')))
                                .map((student) => (
                                    <TableRow key={student.id}>
                                        <TableCell className="w-[80%] font-medium">
                                            <div className="flex items-start justify-start gap-3">
                                                <div className="flex flex-col md:flex-row md:items-center md:gap-2">
                                                    <span className="font-semibold">{student.nama}</span>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-xs text-muted-foreground">({student.nim})</span>
                                                        <GenderIcon gender={student.biodata?.jenis_kelamin} />
                                                        <span className="text-xs text-muted-foreground">{student.biodata?.jenis_kelamin}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell className="w-[20%] text-center">
                                            <Checkbox
                                                checked={selected.includes(student.id)}
                                                onCheckedChange={() => handleSelect(student.id)}
                                                aria-label={`Pilih ${student.nama}`}
                                            />
                                        </TableCell>
                                    </TableRow>
                                ))
                        )}
                    </TableBody>
                    <TableFooter>
                        <TableRow>
                            <TableCell colSpan={2} className="text-right">
                                <Button onClick={handleAlokasiMahasiswa}>
    Dialokasikan {selected.length} Mahasiswa
</Button>
                            </TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell colSpan={2}>
                                <div className="text-sm text-muted-foreground">Total Mahasiswa: {kelas.data.length}</div>
                            </TableCell>
                        </TableRow>
                    </TableFooter>
                </Table>
            </div>
        </div>
    );
};

export default Section1;
