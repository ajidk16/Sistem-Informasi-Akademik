import {SelectOption } from '@/components/shared/filter-select-input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useState } from 'react';
import { ComboboxField } from '@/components/shared/combobox-field';
import { PageProps } from '@/types';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { Kampus } from '@/types/master-data/kampus';
import { Prodi } from '@/types/master-data/prodi';
import { Program } from '@/types/master-data/program';
import { usePage } from '@inertiajs/react';
import axios from 'axios';
import { router } from '@inertiajs/react';
import { toast } from 'sonner';
import { Mahasiswa } from '@/types/mahasiswa/mahasiswa';

interface FiltersState {
    tahun_akademik_id: string;
    m_prodi_id: string;
    kampus_id: string;
    m_program_id: string;
    kelas_id: string;
}

export interface FilterConfig {
    id: keyof FiltersState;
    label: string;
    placeholder: string;
    options: SelectOption[];
}
interface IndexProps extends PageProps {
    setup_tahun_akademik: TahunAkademik[];
    setup_kampus: Kampus[];
    setup_prodi: Prodi[];
    setup_program: Program[];
    mahasiswa: {
        data: Mahasiswa[];
        links: {
            url: string | null;
            label: string;
            active: boolean;
        }[];
    }; // tambahkan agar mahasiswa bisa diakses dari props
}

const Section2 = () => {
    const { setup_kampus, setup_tahun_akademik,setup_prodi, setup_program, mahasiswa } = usePage<IndexProps>().props;

    // Debug: Log data yang diterima


    const [filters, setFilters] = useState(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const kelas_id = localStorage.getItem('kelas_id') || '';
        const m_prodi_id = urlParams.get('m_prodi_id') || '';
        const m_program_id = urlParams.get('m_program_id') || '';
        const initialFilters = {
            tahun_akademik_id: urlParams.get('tahun_akademik_id') || '',
            prodi_id: urlParams.get('prodi_id') || '',
            kampus_id: urlParams.get('kampus_id') || '',
            program_id: urlParams.get('program_id') || '',
            kelas_id: kelas_id,
            m_prodi_id: m_prodi_id,
            m_program_id: m_program_id,
        };


        return initialFilters;
    });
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

        // Konversi URLSearchParams ke object untuk dikirim ke router
        return Object.fromEntries(currentParams);
    };

    const [selected, setSelected] = useState<string[]>([]); // State untuk menyimpan ID mahasiswa yang dipilih

    // Fungsi untuk menangani perubahan checkbox
    const handleSelect = (studentId: string) => {
        setSelected((prev) => (prev.includes(studentId) ? prev.filter((id) => id !== studentId) : [...prev, studentId]));
    };

    const handleSelectAll = () => {
        // Jika sudah terpilih semua, kosongkan. Jika belum, pilih semua.
        if (selected.length === mahasiswa.data.length) {
            setSelected([]);
        } else {
            setSelected(mahasiswa.data.map((s) => s.id.toString()));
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
             id: 'm_prodi_id',
             label: 'Prodi',
             placeholder: 'Pilih Prodi',
             options: setup_prodi?.map((prodi) => ({
                 value: prodi.id.toString(),
                 label: `${prodi.nama_prodi}`,
             })),
         },
         {
             id: 'm_program_id',
             label: 'Program',
             placeholder: 'Pilih Program',
             options: setup_program?.map((program) => ({
                 value: program.id.toString(),
                 label: `${program.nama}`,
             })),
         },
     ];

    // Handler untuk mengupdate filter dan melakukan pencarian
    const handleFilterChange = (filterName: keyof typeof filters, value: string) => {

        // Update state filters
        const updatedFilters = { ...filters, [filterName]: value };
        setFilters(updatedFilters);
         const nextFilters = {
            ...filters,
            [filterName]: value,
        };
        // Update URL params dan lakukan pencarian
        const urlParams = updateUrlWithFilters(nextFilters);


        // router.get(window.location.pathname, urlParams, {
        //     preserveState: true,
        //     replace: true,
        //     onSuccess: () => {
        //         console.log('Filter search completed successfully');
        //     },
        //     onError: (errors) => {
        //         console.error('Filter search failed:', errors);
        //     }
        // });
    };    // Handler untuk pencarian dengan semua filter saat ini
    const handleFilterSearch = () => {


        // Bersihkan filter yang kosong dan siapkan untuk dikirim
        const cleanFilters = Object.entries(filters).reduce((acc, [key, value]) => {
            if (value && value !== '') {
                acc[key] = value;
            }
            return acc;
        }, {} as Record<string, string>);

        // Pastikan kelas_id dari localStorage juga dikirim
        const kelas_id = localStorage.getItem('kelas_id');
        if (kelas_id) {
            cleanFilters.kelas_id = kelas_id;
        }


        router.get(window.location.pathname, cleanFilters, {
            preserveState: true,
            replace: true,
            onSuccess: () => {
                console.log('Manual search completed successfully');
            },
            onError: (errors) => {
                console.error('Manual search failed:', errors);
            }
        });
    };

    // Handler alokasi mahasiswa
    const handleAlokasi = async () => {
        if (selected.length === 0) {
            toast.error('Silakan pilih mahasiswa terlebih dahulu!');
            return;
        }

        const kelas_id = localStorage.getItem('kelas_id');
        if (!kelas_id) {
            toast.error('Kelas ID tidak ditemukan!');
            return;
        }

        try {
            await axios.post('/dashboard/baa/pembagian-kelas/alokasi', {
                mahasiswa_ids: selected,
                kelas_id
            });

            // Refresh data setelah alokasi berhasil
            handleFilterSearch();
            setSelected([]); // Clear selection
            toast.success('Sukses alokasi mahasiswa!');
        } catch (e) {
            console.error('Alokasi error:', e);
            toast.error('Gagal alokasi mahasiswa, silakan coba lagi.');
        }
    };

    return (
        <div className="relative rounded-md shadow">
            <h2 className="rounded-t-md bg-green-500 p-4 text-lg font-semibold text-white">Mahasiswa</h2>
            <div className="flex flex-col space-y-4 p-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {filterConfigs.map((filter) => (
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
                    ))}
                </div>
                <div className="mb-6">
                    <Button onClick={handleFilterSearch}>Tampilkan</Button>
                </div>

                <span className="text-xs italic">Jika data tidak ditemukan, mungkin sudah masuk di kelompok lain pada kegiatan yang sama</span>

                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[20%] text-center">
                                <Checkbox checked={selected.length === mahasiswa.data.length} onCheckedChange={handleSelectAll} aria-label="Pilih Semua" />
                            </TableHead>
                            <TableHead>No. Mahasiswa</TableHead>
                            <TableHead>Nama</TableHead>
                            <TableHead>Prodi</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {(() => {


                            if (mahasiswa.data.length === 0) {

                                return (
                                    <TableRow>
                                        <TableCell colSpan={4} className="text-center">Tidak ada mahasiswa</TableCell>
                                    </TableRow>
                                );
                            }

                            return mahasiswa.data.map((student) => (
                                <TableRow key={student.id}>
                                    <TableCell className="w-[20%] text-center">
                                        <Checkbox
                                            checked={selected.includes(student.id.toString())}
                                            onCheckedChange={() => handleSelect(student.id.toString())}
                                            aria-label={`Pilih ${student.nama}`}
                                        />
                                    </TableCell>
                                    <TableCell className="font-medium">
                                        <div className="flex items-start justify-start gap-3">
                                            <div className="flex flex-col md:flex-row md:items-center md:gap-2">
                                                <span className="font-semibold">{student.nim}</span>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>{student.nama}</TableCell>
                                    <TableCell>{student.prodi.nama_prodi || '-'}</TableCell>
                                </TableRow>
                            ));
                        })()}
                    </TableBody>
                    <TableFooter>
                        <TableRow>
                            <TableCell colSpan={4} className="text-right">
                                <Button onClick={handleAlokasi}>Dialokasikan {selected.length} Mahasiswa</Button>
                            </TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell colSpan={4}>
                                <div className="text-sm text-muted-foreground">Total Mahasiswa: {mahasiswa.data.length}</div>
                            </TableCell>
                        </TableRow>
                    </TableFooter>
                </Table>
            </div>
        </div>
    );
};

export default Section2;
