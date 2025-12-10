'use client';

import { Header } from '@/components/header';
import { ComboboxField } from '@/components/shared/combobox-field';
import { SelectOption } from '@/components/shared/filter-select-input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { usePage,router } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Prodi } from '@/types/master-data/prodi';
import { Fakultas } from '@/types/master-data/fakultas';
import { Kampus } from '@/types/master-data/kampus';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { ChevronDown, ChevronUp, GraduationCap, Building, Users, MapPin, Loader2 } from 'lucide-react';
import React, { Fragment, useState,useCallback } from 'react';
import { AsyncComboboxField } from '@/components/shared/async-combobox-field';
import { StatusMahasiswa } from '@/types/master-data/referensi/status-mahasiswa';
import axios from 'axios';
import { toast } from 'sonner';

interface MahasiswaData {
    id: string;
    pmb: string;
    nama: string;
    asalSekolah: string;
    formulir: string;
    program: string;
    status: 'Lulus' | 'Tidak Lulus' | 'Diproses';
    pilihan: string;
    prestasi: number;
    nilaiUjian: number;
    nilaiSekolah: number;
    detail: {
        email: string;
        telepon: string;
        alamat: string;
        catatanVerifikator: string;
    };
}

const dummyMahasiswaData: MahasiswaData[] = [
    {
        id: 'mhs-001',
        pmb: '2024/G1',
        nama: 'Aulia Rahman',
        asalSekolah: 'SMA Negeri 3 Bandung',
        formulir: 'Reguler',
        program: 'S1',
        status: 'Diproses',
        pilihan: 'Teknik Informatika',
        prestasi: 88,
        nilaiUjian: 92,
        nilaiSekolah: 85,
        detail: {
            email: 'aulia.r@example.com',
            telepon: '081234567890',
            alamat: 'Jl. Cihampelas No. 12, Bandung',
            catatanVerifikator: 'Berkas lengkap, menunggu hasil ujian.',
        },
    },
    {
        id: 'mhs-002',
        pmb: '2024/G1',
        nama: 'Budi Hartono',
        asalSekolah: 'SMK Telkom Jakarta',
        formulir: 'Beasiswa',
        program: 'D3',
        status: 'Lulus',
        pilihan: 'Manajemen Informatika',
        prestasi: 95,
        nilaiUjian: 89,
        nilaiSekolah: 91,
        detail: {
            email: 'budi.h@example.com',
            telepon: '082345678901',
            alamat: 'Jl. Sudirman Kav. 5, Jakarta Selatan',
            catatanVerifikator: 'Memenuhi syarat beasiswa prestasi nasional.',
        },
    },
    {
        id: 'mhs-003',
        pmb: '2024/G2',
        nama: 'Citra Lestari',
        asalSekolah: 'SMA Negeri 1 Yogyakarta',
        formulir: 'Reguler',
        program: 'S1',
        status: 'Tidak Lulus',
        pilihan: 'Desain Komunikasi Visual',
        prestasi: 80,
        nilaiUjian: 74,
        nilaiSekolah: 82,
        detail: {
            email: 'citra.l@example.com',
            telepon: '083456789012',
            alamat: 'Jl. Malioboro No. 34, Yogyakarta',
            catatanVerifikator: 'Nilai ujian tidak memenuhi passing grade.',
        },
    },
];

interface FiltersState {
    status_mahasiswa_id: string;
    prodi_id: string;
    fakultas_id: string;
    kampus_id: string;
    mahasiswa_id: string;
}

interface FilterConfig {
    id: keyof FiltersState;
    label: string;
    placeholder: string;
    options: SelectOption[];
}

// Define page props for setup lists passed from server
interface IndexProps extends PageProps {
    setup_fakultas: Fakultas[];
    setup_kampus: Kampus[];
    status_mahasiswa: StatusMahasiswa[];
}

const Index = () => {
    // Read setup lists from server props
    const { setup_fakultas, setup_prodi, setup_kampus, status_mahasiswa } = usePage<IndexProps>().props;
    const [prodi, setProdi] = useState<Prodi[]>([]);
    const [filters, setFilters] = useState<FiltersState>({
        mahasiswa_id:  new URLSearchParams(window.location.search).get('mahasiswa_id') || '',
        status_mahasiswa_id:  new URLSearchParams(window.location.search).get('status_mahasiswa_id') || '',
        prodi_id:  new URLSearchParams(window.location.search).get('prodi_id') || '',
        kampus_id: new URLSearchParams(window.location.search).get('kampus_id') || '',
        fakultas_id: new URLSearchParams(window.location.search).get('fakultas_id') || '',
    });

    const [selectedMahasiswa, setSelectedMahasiswa] = useState<string>(new URLSearchParams(window.location.search).get('mahasiswa_id') || '');
    const [processingIds, setProcessingIds] = useState<string[]>([]);

    // Add missing handler used by AsyncComboboxField
    const handleMahasiswaSelect = (mahasiswaId: string) => {
        setSelectedMahasiswa(mahasiswaId);
        setFilters((prev) => ({ ...prev, mahasiswa_id: mahasiswaId }));
    };

    const [openRowId, setOpenRowId] = useState<string | null>(null);

    const handleToggleRow = (rowId: string) => {
        setOpenRowId(openRowId === rowId ? null : rowId);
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
            
            if (nextFilters.fakultas_id !== '') {
                axios
                    .get(route('master-data.prodi.filter'), {
                        params: {
                            fakultas_id: nextFilters.fakultas_id,
                        },
                    })
                    .then((response) => {
                        setProdi(response.data);
                    });
            }else{
                  setProdi([]);
            }
    };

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

    const onShowClick = () => {
        console.log('Filters applied:', filters);
    };

    // Handler functions untuk dropdown actions
    // TODO: Replace simulation with actual API calls to backend
    const handleProdiProcess = async (mahasiswaId: string) => {
        setProcessingIds(prev => [...prev, mahasiswaId]);
        try {
            toast.loading('Memproses pindah prodi...', { id: `prodi-${mahasiswaId}` });
            
            // Simulasi API call - replace with actual backend call
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Contoh actual implementation:
            // await axios.post(route('baa.pindah-internal.prodi'), { mahasiswa_id: mahasiswaId });
            
            toast.success('Berhasil memproses pindah prodi!', { id: `prodi-${mahasiswaId}` });
            
            // Refresh data atau redirect ke halaman form
            // router.get(route('baa.pindah-internal.prodi.form', mahasiswaId));
        } catch (error) {
            toast.error('Gagal memproses pindah prodi', { id: `prodi-${mahasiswaId}` });
            console.error('Error processing prodi:', error);
        } finally {
            setProcessingIds(prev => prev.filter(id => id !== mahasiswaId));
        }
    };

    const handleProgramProcess = async (mahasiswaId: string) => {
        setProcessingIds(prev => [...prev, mahasiswaId]);
        try {
            toast.loading('Memproses pindah program...', { id: `program-${mahasiswaId}` });
            
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            toast.success('Berhasil memproses pindah program!', { id: `program-${mahasiswaId}` });
            
            // Implementasi logic untuk proses program
            // Contoh: redirect ke halaman form pindah program
            // router.get(route('baa.pindah-internal.program', mahasiswaId));
        } catch (error) {
            toast.error('Gagal memproses pindah program', { id: `program-${mahasiswaId}` });
            console.error('Error processing program:', error);
        } finally {
            setProcessingIds(prev => prev.filter(id => id !== mahasiswaId));
        }
    };

    const handleKelompokProcess = async (mahasiswaId: string) => {
        setProcessingIds(prev => [...prev, mahasiswaId]);
        try {
            toast.loading('Memproses pindah kelompok...', { id: `kelompok-${mahasiswaId}` });
            
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            toast.success('Berhasil memproses pindah kelompok!', { id: `kelompok-${mahasiswaId}` });
            
            // Implementasi logic untuk proses kelompok
            // Contoh: buka modal atau redirect ke halaman kelompok
            // router.get(route('baa.pindah-internal.kelompok', mahasiswaId));
        } catch (error) {
            toast.error('Gagal memproses pindah kelompok', { id: `kelompok-${mahasiswaId}` });
            console.error('Error processing kelompok:', error);
        } finally {
            setProcessingIds(prev => prev.filter(id => id !== mahasiswaId));
        }
    };

    const handleKampusProcess = async (mahasiswaId: string) => {
        setProcessingIds(prev => [...prev, mahasiswaId]);
        try {
            toast.loading('Memproses pindah kampus...', { id: `kampus-${mahasiswaId}` });
            
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            toast.success('Berhasil memproses pindah kampus!', { id: `kampus-${mahasiswaId}` });
            
            // Implementasi logic untuk proses kampus
            // Contoh: redirect ke halaman form pindah kampus
            // router.get(route('baa.pindah-internal.kampus', mahasiswaId));
        } catch (error) {
            toast.error('Gagal memproses pindah kampus', { id: `kampus-${mahasiswaId}` });
            console.error('Error processing kampus:', error);
        } finally {
            setProcessingIds(prev => prev.filter(id => id !== mahasiswaId));
        }
    };

    const filterConfigs: FilterConfig[] = [
        {
            id: 'fakultas_id',
            label: 'Fakultas',
            placeholder: 'Pilih Fakultas',
            options: setup_fakultas.map((f) => ({
                value: f.id.toString(),
                label: `${f.nama_fakultas}`,
            })),
        },
        {
            id: 'status_mahasiswa_id',
            label: 'Status Mahasiswa',
            placeholder: 'Status Mahasiswa',
            options: status_mahasiswa.map((t) => ({
                value: t.id.toString(),
                label: `${t.nama}`,
            })),
        },
        {
            id: 'prodi_id',
            label: 'Program Studi',
            placeholder: 'Pilih Program Studi',
            options: prodi.map((p) => ({
                value: p.id.toString(),
                label: `${p.nama_prodi}`,
            })),
        },
        
        {
            id: 'kampus_id',
            label: 'Kampus',
            placeholder: 'Pilih Kampus',
            options: setup_kampus.map((k) => ({
                value: k.id.toString(),
                label: `${k.nama}`,
            })),
        },
    ];

    const totalColumns = 12;

    const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';
    const tableUrl = (() => {
        if (typeof window === 'undefined') return currentPath;
        const existing = new URLSearchParams(window.location.search);
        const preserved = new URLSearchParams();
        ['kampus_id', 'prodi_id', 'tahun_akademik_id', 'fakultas_id', 'mahasiswa_id'].forEach((k) => {
            const v = existing.get(k);
            if (v) preserved.set(k, v);
        });
        const suffix = preserved.toString();
        return `${currentPath}${suffix ? `?${suffix}` : ''}`;
    })();

    return (
        <div className="bg-background">
            <Head title="Pindah Internal" />
            <div className="w-full">
                <Header title="Pindah Internal" subtitle="Gunakan filter untuk menampilkan data mahasiswa" />
            </div>

            <Card className="m-6">
                <CardContent>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {filterConfigs.map((filter) => (
                             <ComboboxField
                                key={filter.id}
                                label={filter.label}
                                placeholder={filter.placeholder}
                                options={filter.options}
                                value={filters[filter.id]}
                                onValueChange={(value) => handleFilterChange(filter.id, value)}
                                searchPlaceholder={ `Cari ${filter.label.toLowerCase()}...`}
                                emptyMessage={ ` ${filter.label.toLowerCase()} Tidak ditemukan`}
                            />

                        ))}
                    </div>

                     <div className="grid grid-cols-1 gap-4 my-5 sm:grid-cols-1">
                        <AsyncComboboxField
                            label="Mahasiswa"
                            placeholder="Cari mahasiswa berdasarkan NIM atau nama..."
                            endpoint="/api/v1/master-data/mahasiswa/search"
                            value={selectedMahasiswa}
                            onValueChange={handleMahasiswaSelect}
                            searchPlaceholder="Ketik NIM atau nama mahasiswa..."
                            emptyMessage="Mahasiswa tidak ditemukan"
                        />
                    </div>
                    <Button variant="outline" onClick={handleFilterForm}>
                        Tampilkan
                    </Button>
                </CardContent>
            </Card>

            <Card className="m-6">
                <CardContent className="-mt-4">
                    <TableFilter
                        withFilterPage={true}
                        currentPage={1}
                        perPage={10}
                        url={tableUrl}
                        placeholder="Cari mahasiswa..."
                    />
                    <TableCard className="mt-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-8">#</TableHead>
                                    <TableHead>NPM</TableHead>
                                    <TableHead>Nama</TableHead>
                                    <TableHead>Prodi</TableHead>
                                    <TableHead>Status Awal</TableHead>
                                    <TableHead>Status Mahasiswa</TableHead>
                                    <TableHead>Nohp</TableHead>
                                    <TableHead>Email</TableHead>
                                    <TableHead>Total MK | SKS | TSKS</TableHead>
                                    <TableHead>Konversi MK Internal</TableHead>
                                    <TableHead>Proses</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {dummyMahasiswaData.map((mahasiswa) => (
                                    <Fragment key={mahasiswa.id}>
                                        <TableRow onClick={() => handleToggleRow(mahasiswa.id)} className="cursor-pointer hover:bg-muted/50">
                                            <TableCell className="text-center">
                                                {openRowId === mahasiswa.id ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                                            </TableCell>
                                            <TableCell>{mahasiswa.pmb}</TableCell>
                                            <TableCell className="font-medium">{mahasiswa.nama}</TableCell>
                                            <TableCell>{mahasiswa.asalSekolah}</TableCell>
                                            <TableCell>{mahasiswa.formulir}</TableCell>
                                            <TableCell>{mahasiswa.program}</TableCell>
                                            <TableCell>{mahasiswa.status}</TableCell>
                                            <TableCell>{mahasiswa.pilihan}</TableCell>
                                            <TableCell>{mahasiswa.pilihan}</TableCell>
                                            <TableCell>{mahasiswa.pilihan}</TableCell>
                                            <TableCell>
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button 
                                                            variant="outline" 
                                                            size="sm"
                                                            className="bg-green-500 text-white hover:bg-green-600 border-green-500"
                                                            onClick={(e) => e.stopPropagation()}
                                                            disabled={processingIds.includes(mahasiswa.id)}
                                                        >
                                                            {processingIds.includes(mahasiswa.id) ? (
                                                                <>
                                                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                                    Memproses...
                                                                </>
                                                            ) : (
                                                                <>
                                                                    Ajukan
                                                                    <ChevronDown className="ml-2 h-4 w-4" />
                                                                </>
                                                            )}
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end" className="w-48">
                                                        <DropdownMenuLabel>Pilih Proses</DropdownMenuLabel>
                                                        <DropdownMenuSeparator />
                                                        <DropdownMenuItem 
                                                            onClick={() => handleProdiProcess(mahasiswa.id)}
                                                            disabled={processingIds.includes(mahasiswa.id)}
                                                            className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                                                        >
                                                            <GraduationCap className="mr-2 h-4 w-4" />
                                                            Prodi
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem 
                                                            onClick={() => handleProgramProcess(mahasiswa.id)}
                                                            disabled={processingIds.includes(mahasiswa.id)}
                                                            className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                                                        >
                                                            <Building className="mr-2 h-4 w-4" />
                                                            Program
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem 
                                                            onClick={() => handleKelompokProcess(mahasiswa.id)}
                                                            disabled={processingIds.includes(mahasiswa.id)}
                                                            className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                                                        >
                                                            <Users className="mr-2 h-4 w-4" />
                                                            Kelompok
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem 
                                                            onClick={() => handleKampusProcess(mahasiswa.id)}
                                                            disabled={processingIds.includes(mahasiswa.id)}
                                                            className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                                                        >
                                                            <MapPin className="mr-2 h-4 w-4" />
                                                            Kampus
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </TableCell>
                                        </TableRow>

                                        {openRowId === mahasiswa.id && (
                                            <TableRow className="bg-muted hover:bg-muted">
                                                <TableCell colSpan={totalColumns} className="p-4">
                                                    <Accordion type="single" collapsible defaultValue="item-1">
                                                        <AccordionItem value="item-1">
                                                            <AccordionTrigger className="font-semibold">Informasi Kontak & Alamat</AccordionTrigger>
                                                            <AccordionContent>
                                                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                                                    <div className="flex flex-col">
                                                                        <span className="text-xs font-medium text-muted-foreground">Email</span>
                                                                        <span>{mahasiswa.detail.email}</span>
                                                                    </div>
                                                                    <div className="flex flex-col">
                                                                        <span className="text-xs font-medium text-muted-foreground">Telepon</span>
                                                                        <span>{mahasiswa.detail.telepon}</span>
                                                                    </div>
                                                                    <div className="col-span-full flex flex-col">
                                                                        <span className="text-xs font-medium text-muted-foreground">Alamat</span>
                                                                        <span>{mahasiswa.detail.alamat}</span>
                                                                    </div>
                                                                </div>
                                                            </AccordionContent>
                                                        </AccordionItem>

                                                        <AccordionItem value="item-2">
                                                            <AccordionTrigger className="font-semibold">Catatan Verifikator</AccordionTrigger>
                                                            <AccordionContent>
                                                                <p className="text-sm">{mahasiswa.detail.catatanVerifikator}</p>
                                                            </AccordionContent>
                                                        </AccordionItem>

                                                        <AccordionItem value="item-3">
                                                            <AccordionTrigger className="font-semibold">Aksi Lanjutan</AccordionTrigger>
                                                            <AccordionContent>
                                                                <div className="flex gap-2">
                                                                    <Button size="sm" variant="outline">
                                                                        Verifikasi Berkas
                                                                    </Button>
                                                                    <Button size="sm" variant="destructive">
                                                                        Tolak Pendaftaran
                                                                    </Button>
                                                                </div>
                                                            </AccordionContent>
                                                        </AccordionItem>
                                                    </Accordion>
                                                </TableCell>
                                            </TableRow>
                                        )}
                                    </Fragment>
                                ))}
                            </TableBody>
                        </Table>
                    </TableCard>
                </CardContent>
            </Card>
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
