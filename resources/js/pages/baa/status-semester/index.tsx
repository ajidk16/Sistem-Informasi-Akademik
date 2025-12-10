'use client';

import { Header } from '@/components/header';
import { FilterSelectInput, SelectOption } from '@/components/shared/filter-select-input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import React, { Fragment, useEffect, useState } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { PageProps } from '@/types';
import { Prodi } from '@/types/master-data/prodi';
import { Kampus } from '@/types/master-data/kampus';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { usePage, router } from '@inertiajs/react';
import { toast } from 'sonner';
import PagePagination from '@/components/page-pagination';
import { mapPaginationData } from '@/utils/pagination-map';
import { ComboboxField } from '@/components/shared/combobox-field';
import { Fakultas } from '@/types/master-data/fakultas';

interface MahasiswaData {
    id: string | number;
    pmb?: string;
    nama?: string;
    asalSekolah?: string;
    formulir?: string;
    program?: string;
    status?: string;
    pilihan?: string;
    prestasi?: number;
    nilaiUjian?: number;
    nilaiSekolah?: number;
    status_mahasiswa_id?: string;
    biodata?: { email?: string; phone?: string; alamat?: string };
}

interface IndexProps extends PageProps {
    prodi: Prodi[];
    kampus: Kampus[];
    tahun_akademik: TahunAkademik[];
    mahasiswa: { data: any[]; current_page: number; per_page: number };
    status_mahasiswa: { id: number; kode: string; nama: string }[];
    setup_fakultas?: Fakultas[]; // optional if backend doesn't send yet
}

interface FiltersState {
    kampus_id: string;
    prodi_id: string;
    tahun_akademik_id: string;
    fakultas_id: string;
}

interface FilterConfig {
    id: keyof FiltersState;
    label: string;
    placeholder: string;
    options: SelectOption[];
    disabled?: boolean;
}

const Index = () => {
    const { prodi, kampus, tahun_akademik, mahasiswa, status_mahasiswa, setup_fakultas = [] } = usePage<IndexProps>().props;
    const setup_prodi = prodi;
    const setup_kampus = kampus;
    const setup_tahun_akademik = tahun_akademik;

    const statusMahasiswaList: SelectOption[] = (status_mahasiswa || []).map((s) => ({ value: String(s.id), label: s.nama }));

    const [filters, setFilters] = useState<FiltersState>({
        kampus_id: '',
        prodi_id: '',
        tahun_akademik_id: '',
        fakultas_id: '',
    });

    const [filteredMahasiswaData, setFilteredMahasiswaData] = useState<MahasiswaData[]>([]);
    const [rowStatus, setRowStatus] = useState<Record<string | number, string>>({});
    const [submitting, setSubmitting] = useState(false);

    // Initialize filters from current URL (so selects reflect active filters)
    useEffect(() => {
        if (typeof window === 'undefined') return;
        const qs = new URLSearchParams(window.location.search);
        setFilters((prev) => ({
            ...prev,
            kampus_id: qs.get('kampus_id') || '',
            prodi_id: qs.get('prodi_id') || '',
            tahun_akademik_id: qs.get('tahun_akademik_id') || '',
            fakultas_id: qs.get('fakultas_id') || '',
        }));
    }, []);

    // Sync table data whenever props.mahasiswa changes (after filtering/navigating)
    useEffect(() => {
        const mapped = (mahasiswa?.data || []).map((m: any) => ({
            id: m.id,
            pmb: m.nim,
            nama: m.biodata?.nama,
            asalSekolah: m.prodi?.nama_prodi,
            formulir: m.program?.nama,
            program: m.program?.nama,
            status: m.stt,
            pilihan: m.prodi?.nama_prodi,
            prestasi: 0,
            nilaiUjian: 0,
            nilaiSekolah: 0,
            status_mahasiswa_id: m.status_mahasiswa_id,
            biodata: { email: m.biodata?.email, phone: m.biodata?.whatsapp, alamat: m.biodata?.alamat },
        }));
        setFilteredMahasiswaData(mapped);
        const statusMap = (mahasiswa?.data || []).reduce((acc: Record<string | number, string>, m: any) => {
            // pastikan value selalu string agar matching dengan options (yang berupa string)
            acc[m.id] = m.status_mahasiswa_id != null ? String(m.status_mahasiswa_id) : '';

            return acc;
        }, {} as Record<string | number, string>);

        setRowStatus(statusMap);
    }, [mahasiswa]);

    const handleFilterChange = (filterName: keyof typeof filters, value: string) => {
        setFilters((prevFilters: FiltersState) => {
            const newFilters = { ...prevFilters, [filterName]: value };
            return newFilters;
        });
    };

    const handleRowStatusChange = (mahasiswaId: string | number, value: string) => {
        setRowStatus((prev) => ({ ...prev, [mahasiswaId]: value }));
    };

    const onShowClick = () => {
        const params = new URLSearchParams();
        if (filters.kampus_id) params.set('kampus_id', filters.kampus_id);
        if (filters.prodi_id) params.set('prodi_id', filters.prodi_id);
        if (filters.tahun_akademik_id) params.set('tahun_akademik_id', filters.tahun_akademik_id);
        if (filters.fakultas_id) params.set('fakultas_id', filters.fakultas_id);
        router.get(window.location.pathname, Object.fromEntries(params), { preserveState: true, replace: true });
    };

    const handleSaveAll = () => {
        const saveUrl = `${window.location.pathname.replace(/\/$/, '')}/save-all`;
        const items = filteredMahasiswaData
            .map((m) => ({ mahasiswa_id: m.id, status: rowStatus[m.id] }))
            .filter((x) => x.status && String(x.status).length > 0);

        if (items.length === 0) {
            toast.error('Pilih status untuk minimal satu mahasiswa.');
            return;
        }

        setSubmitting(true);
        router.post(
            saveUrl,
            { items },
            {
                preserveScroll: true,
                onSuccess: () => {
                    toast.success('Berhasil menyimpan status.');
                },
                onError: () => {
                    toast.error('Gagal menyimpan status. Periksa input Anda.');
                },
                onFinish: () => setSubmitting(false),
            }
        );
    };

    const handleCetakRekap = () => {
        const rekapUrl = `${window.location.pathname.replace(/\/$/, '')}/rekap${window.location.search || ''}`;
        window.open(rekapUrl, '_blank');
    };

    // Build filter configs using setup_* like the sample
    const filterConfigs: FilterConfig[] = [
        {
            id: 'tahun_akademik_id',
            label: 'Tahun Akademik',
            placeholder: 'Pilih Tahun Akademik',
            options: setup_tahun_akademik.map((t) => ({
                value: t.id.toString(),
                label: `${t.nama_tahun_akademik}`,
            })),
        },
        {
            id: 'prodi_id',
            label: 'Program Studi',
            placeholder: 'Pilih Program Studi',
            options: setup_prodi.map((p) => ({
                value: p.id.toString(),
                label: `${p.nama_prodi}`,
            })),
        },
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
            id: 'kampus_id',
            label: 'Kampus',
            placeholder: 'Pilih Kampus',
            options: setup_kampus.map((k) => ({
                value: k.id.toString(),
                label: `${k.nama}`,
            })),
        },
    ];

    const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';
    const tableUrl = (() => {
        if (typeof window === 'undefined') return currentPath;
        const existing = new URLSearchParams(window.location.search);
        const preserved = new URLSearchParams();
        ['kampus_id', 'prodi_id', 'tahun_akademik_id', 'fakultas_id'].forEach((k) => {
            const v = existing.get(k);
            if (v) preserved.set(k, v);
        });
        const suffix = preserved.toString();
        return `${currentPath}${suffix ? `?${suffix}` : ''}`;
    })();

    return (
        <div className="bg-background">
            <Head title="Status Semester" />
            <div className="w-full">
                <Header title="Status Semester" subtitle="Gunakan filter untuk menampilkan data mahasiswa" />
            </div>

            <Card className="m-6">
                <CardContent>
                    <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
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
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" onClick={onShowClick} disabled={submitting}>
                            Tampilkan
                        </Button>

                    </div>

                    {/* Informational notes below filters */}
                    <Alert className="mt-4">
                        <AlertDescription>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>
                                    Status ini wajib dilakukan pada akhir setiap semester (Sebelum kalender tahun akademik ditutup), sehingga mahasiswa memiliki status semester tetap pada tahun akademik berjalan
                                </li>
                                <li>Jangan melakukan set Aktif Mahasiswa jika semester sudah selesai</li>
                                <li>Koordinasikan Set Status Aktif dengan bagian Keuangan</li>
                                <li>Lakukan perhitungan IPK berdasarkan tahun yang sedang diproses</li>
                            </ul>
                        </AlertDescription>
                    </Alert>
                </CardContent>
            </Card>

            <Card className="m-6">
                <CardContent className="-mt-4">
                    <TableFilter
                        withFilterPage={true}
                        currentPage={mahasiswa?.current_page || 1}
                        perPage={mahasiswa?.per_page || 10}
                        url={tableUrl}
                        placeholder="Cari mahasiswa..."
                    />
                    <TableCard className="mt-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-8">#</TableHead>
                                    <TableHead>NPM | NIM</TableHead>
                                    <TableHead>Mahasiswa</TableHead>
                                    <TableHead>Status Awal</TableHead>
                                    <TableHead>Status Mahasiswa</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Sesi</TableHead>
                                    <TableHead>SKS</TableHead>
                                    <TableHead>Total SKS</TableHead>
                                    <TableHead>IPS</TableHead>
                                    <TableHead>IPK</TableHead>
                                    <TableHead>Biaya</TableHead>
                                    <TableHead>Info</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredMahasiswaData.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={13} className="text-center text-muted-foreground">
                                            Tidak ada data.
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    filteredMahasiswaData.map((mahasiswa, idx) => (
                                        <Fragment key={mahasiswa.id}>
                                            <TableRow className="cursor-pointer hover:bg-muted/50">
                                                <TableCell className="text-center">{idx + 1}</TableCell>
                                                <TableCell>{mahasiswa.pmb}</TableCell>
                                                <TableCell className="font-medium">{mahasiswa.nama}</TableCell>
                                                <TableCell>{mahasiswa.asalSekolah}</TableCell>
                                                <TableCell>{mahasiswa.formulir}</TableCell>
                                                <TableCell>
                                                    <div>
                                                        <FilterSelectInput
                                                            placeholder="Pilih Status"
                                                            options={statusMahasiswaList}
                                                            value={rowStatus[mahasiswa.id] ?? ''}
                                                            onChange={(value) => handleRowStatusChange(mahasiswa.id, value)}
                                                        />
                                                    </div>
                                                </TableCell>
                                                {/* Menampilkan status dari data asli */}
                                                <TableCell>{mahasiswa.status}</TableCell>
                                                <TableCell>{mahasiswa.pilihan}</TableCell>
                                                <TableCell>{mahasiswa.prestasi}</TableCell>
                                                <TableCell>{mahasiswa.nilaiUjian}</TableCell>
                                                <TableCell>{mahasiswa.nilaiSekolah}</TableCell>
                                                <TableCell>{mahasiswa.nilaiSekolah}</TableCell>
                                                <TableCell>{mahasiswa.nilaiSekolah}</TableCell>
                                            </TableRow>
                                        </Fragment>
                                    ))
                                )}
                            </TableBody>
                        </Table>

                    </TableCard>
                    <div className="flex items-center mt-4 gap-2">
                        <Button onClick={handleSaveAll} disabled={submitting}>
                            {submitting ? 'Menyimpan...' : 'Simpan Semua'}
                        </Button>
                        <Button variant="secondary" onClick={handleCetakRekap} disabled={submitting}>
                            Cetak Rekap Status
                        </Button>
                    </div>
                    {(() => {
                        const paginationData = mapPaginationData(mahasiswa as any);
                        return <PagePagination data={paginationData as any} />;
                    })()}
                </CardContent>
            </Card>
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
