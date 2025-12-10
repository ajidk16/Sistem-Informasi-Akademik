'use client';

import { Header } from '@/components/header';
import { ComboboxField } from '@/components/shared/combobox-field';
import DynamicDropdown, { MenuNode } from '@/components/shared/dynamic-dropdown';
import { SelectOption } from '@/components/shared/filter-select-input';
// import { Badge } from '@/components/ui/badge';
import PagePagination from '@/components/page-pagination';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { PageProps } from '@/types/index';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { Fakultas } from '@/types/master-data/fakultas';
import { Kampus } from '@/types/master-data/kampus';
import { Kurikulum } from '@/types/master-data/matakuliah/kurikulum';
import { Prodi } from '@/types/master-data/prodi';
import { Program } from '@/types/master-data/program';
import { Hari } from '@/types/master-data/referensi/hari';
import { Remedial, RemedialLink } from '@/types/prodi/remedial';
import { usePermissionsMap } from '@/utils/has-permissions';
import { mapPaginationData } from '@/utils/pagination-map';
import { Head, router, usePage } from '@inertiajs/react';
import { Ellipsis, Plus } from 'lucide-react';
import React, { Fragment, useState } from 'react';
import { toast } from 'sonner';

interface FiltersState {
    kampus_id: string;
    tahun_akademik_id: string;
    prodi_id: string;
    program_id: string;
    kurikulum_id: string;
    hari_id: string;
}

interface FilterConfig {
    id: keyof FiltersState;
    label: string;
    placeholder: string;
    options: SelectOption[];
}

interface IndexProps extends PageProps {
    remedials: {
        data: Remedial[];
        links: RemedialLink[];
        current_page: number;
        per_page: number;
    };
    tahun_akademik: TahunAkademik[];
    fakultas_id: Fakultas[];
    kampus_id: Kampus[];
    prodi_id: Prodi[];
    program_id: Program[];
    kurikulum_id: Kurikulum[];
    hari_id: Hari[];
    currentPage: number;
    perPage: number;
}

const Index = () => {
    const { tahun_akademik, kampus_id, remedials, prodi_id, program_id, kurikulum_id, hari_id } = usePage<IndexProps>().props;

    const [filters, setFilters] = useState({
        tahun_akademik_id: new URLSearchParams(window.location.search).get('tahun_akademik_id') ?? localStorage.getItem('tahun_akademik_id'),
        kampus_id: new URLSearchParams(window.location.search).get('kampus_id') ?? localStorage.getItem('kampus_id'),
        prodi_id: new URLSearchParams(window.location.search).get('prodi_id') ?? localStorage.getItem('prodi_id'),
        program_id: new URLSearchParams(window.location.search).get('program_id') ?? localStorage.getItem('program_id'),
        kurikulum_id: new URLSearchParams(window.location.search).get('kurikulum_id') ?? localStorage.getItem('kurikulum_id'),
        hari_id: new URLSearchParams(window.location.search).get('hari_id') ?? '',
    });

    const permissions = usePermissionsMap(['prodi.remedial.create', 'prodi.remedial.update']);
    // Mapping pagination data
    const paginationData = mapPaginationData(remedials);

    const handleFilterChange = (filterName: keyof typeof filters, value: string) => {
        setFilters((prevFilters) => ({
            ...prevFilters,
            [filterName]: value,
        }));
    };

    const onShowClick = () => {
        // console.log('Filters applied:', filters);
        const searchParams = new URLSearchParams();
        Object.entries(filters).forEach(([key, value]) => {
            if (value) {
                searchParams.append(key, value);
            }
        });

        router.get(window.location.pathname, Object.fromEntries(searchParams), {
            preserveState: true,
            replace: true,
        });
    };

    const filterConfigs: FilterConfig[] = [
        {
            id: 'tahun_akademik_id',
            label: 'Tahun Akademik',
            placeholder: 'Pilih Tahun Akademik',
            options: tahun_akademik.map((tahun) => ({
                value: tahun.id.toString(),
                label: tahun.nama_tahun_akademik,
            })),
        },
        {
            id: 'kampus_id',
            label: 'kampus',
            placeholder: 'Pilih kampus',
            options: kampus_id.map((kampus) => ({
                value: kampus.id.toString(),
                label: kampus.nama,
            })),
        },
        {
            id: 'prodi_id',
            label: 'prodi',
            placeholder: 'Pilih prodi',
            options: prodi_id.map((prodi) => ({
                value: prodi.id.toString(),
                label: prodi.nama_prodi,
            })),
        },
        {
            id: 'program_id',
            label: 'program',
            placeholder: 'Pilih program',
            options: program_id.map((program) => ({
                value: program.id.toString(),
                label: program.nama,
            })),
        },
        {
            id: 'kurikulum_id',
            label: 'Kurikulum',
            placeholder: 'Pilih kurikulum',
            options: kurikulum_id.map((kurikulum) => ({
                value: kurikulum.id.toString(),
                label: kurikulum.nama,
            })),
        },
        {
            id: 'hari_id',
            label: 'Hari',
            placeholder: 'Pilih hari',
            options: hari_id.map((hari) => ({
                value: hari.id.toString(),
                label: hari.nama,
            })),
        },
    ];

    const menuCetakJadwal: MenuNode[] = [
        {
            type: 'group',
            items: [
                {
                    type: 'item',
                    label: 'Laporan Remedial Mahasiswa',
                    onSelect: () => alert('Laporan Remedial Mahasiswa clicked'),
                },
                {
                    type: 'item',
                    label: 'Semua Jadwal',
                    onSelect: () => alert('Semua Jadwal clicked'),
                },
                {
                    type: 'item',
                    label: 'Semua Peserta Remedial',
                    onSelect: () => alert('Semua Peserta Remedial clicked'),
                },
                {
                    type: 'item',
                    label: 'Mahasiswa Gagal',
                    onSelect: () => alert('Mahasiswa Gagal clicked'),
                },
            ],
        },
    ];

    const menuCetakLaporan: MenuNode[] = [
        {
            type: 'group',
            items: [
                {
                    type: 'item',
                    label: 'Copy',
                    onSelect: () => alert('Copy clicked'),
                },
                {
                    type: 'item',
                    label: 'CSV',
                    onSelect: () => alert('CSV clicked'),
                },
                {
                    type: 'item',
                    label: 'Print',
                    onSelect: () => alert('Print clicked'),
                },
                {
                    type: 'item',
                    label: 'PDF',
                    onSelect: () => alert('PDF clicked'),
                },
                {
                    type: 'item',
                    label: 'Excel',
                    onSelect: () => alert('Excel clicked'),
                },
            ],
        },
    ];
    const handleKehadiran = async (remedialId: number, id: number) => {
        // Build params object from current filters (only include non-empty values)
        const params: Record<string, string> = {};
        Object.entries(filters).forEach(([key, val]) => {
            if (val && val !== '') {
                params[key] = val as string;
            }
        });

        // Navigate to the program route and include current filters as query params
        router.get(route('prodi.remedial.kehadiran', [remedialId, id]), params, {
            preserveState: true,
        });
    };
    const handleNilai = async (id: number) => {
        // Build params object from current filters (only include non-empty values)
        const params: Record<string, string> = {};
        Object.entries(filters).forEach(([key, val]) => {
            if (val && val !== '') {
                params[key] = val as string;
            }
        });

        // Navigate to the program route and include current filters as query params
        router.get(route('prodi.remedial.nilai', id), params, {
            preserveState: true,
        });
    };
    const handleReset = () => {
        router.get(
            window.location.pathname,
            {},
            {
                replace: true,
            },
        );
    };

    return (
        <div className="bg-background">
            <Head title="Remedial Mahasiswa" />
            <div className="w-full">
                <Header title="Remedial Mahasiswa" subtitle="Gunakan untuk mengelola jadwal remedial">
                    {permissions['prodi.remedial.create'] && (
                        <Button onClick={() => router.get(route('prodi.remedial.create'))}>
                            <Plus size={16} />
                            Jadwal Remedial
                        </Button>
                    )}
                </Header>
            </div>

            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Filter Akademik</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                        {filterConfigs.map((filter) => (
                            <ComboboxField
                                key={filter.id}
                                label={filter.label}
                                placeholder={filter.placeholder}
                                options={filter.options}
                                value={filters[filter.id] ?? ''}
                                onChange={(value) => handleFilterChange(filter.id, value)}
                            />
                        ))}
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                            <Button onClick={onShowClick}>Tampilkan</Button>
                            <Button onClick={handleReset} className="mx-2" variant="yellow">
                                Reset
                            </Button>
                            <DynamicDropdown items={menuCetakJadwal} triggerLabel="Cetak Jadwal" />
                        </div>
                        <div></div>
                    </div>
                </CardContent>
            </Card>

            <Card className="m-6">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle>Daftar Laporan</CardTitle>
                        <div>
                            <DynamicDropdown items={menuCetakLaporan} size="sm" triggerLabel="Cetak Laporan" align="end" />
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="-mt-4">
                    <TableFilter
                        withFilterPage={true}
                        currentPage={1}
                        perPage={10}
                        url={route('prodi.remedial.index')}
                        placeholder="Cari remedial..."
                    />
                    <TableCard className="mt-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-8">#</TableHead>
                                    <TableHead>Matkul</TableHead>
                                    <TableHead>Dosen Pengampun</TableHead>
                                    <TableHead>Tamggal Pertemuan</TableHead>
                                    <TableHead className="text-center">Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            {/* {remedial.final ? <Badge variant="destructive">16783 - Sudah Final</Badge> : "-"} */}

                            <TableBody>
                                {remedials.data.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={6} className="text-center">
                                            Tidak ada data
                                        </TableCell>
                                    </TableRow>
                                )}

                                {remedials.data.map((remedial, idx) => (
                                    <Fragment key={`uts-${idx}`}>
                                        <TableRow className="cursor-pointer hover:bg-muted/50">
                                            <TableCell className="px-3 text-center">
                                                {++idx + (remedials.current_page - 1) * remedials.per_page}
                                            </TableCell>
                                            <TableCell>{remedial.mk_kode ? remedial.mk_kode + ' - ' + remedial.nama : '-'}</TableCell>
                                            <TableCell>{remedial.dosen.name}</TableCell>
                                            <TableCell>
                                                {remedial.details && remedial.details.length > 0 ? (
                                                    <div>
                                                        {remedial.details.map((detail, idx) => (
                                                            <div key={idx} style={{ display: 'flex', alignItems: 'center', marginBottom: 4 }}>
                                                                <span>
                                                                    • {detail.tanggal}{' '}
                                                                    {detail.jam_mulai && detail.jam_selesai
                                                                        ? ` ${detail.jam_mulai} - ${detail.jam_selesai}`
                                                                        : ''}
                                                                </span>
                                                                <Button className="ms-3" onClick={() => handleKehadiran(remedial.id, detail.id)}>
                                                                    <span style={{ marginRight: 4, display: 'flex', alignItems: 'center' }}>
                                                                        <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                                                                            <rect width="20" height="20" rx="4" fill="#fff" />
                                                                            <path d="M6 10l3 3 5-5" stroke="#222" strokeWidth="2" fill="none" />
                                                                        </svg>
                                                                    </span>
                                                                    Isi Kehadiran
                                                                </Button>
                                                            </div>
                                                        ))}
                                                    </div>
                                                ) : (
                                                    '-'
                                                )}
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex items-center justify-center">
                                                    <DynamicDropdown
                                                        size="icon"
                                                        triggerLabel={<Ellipsis size={16} />}
                                                        align="end"
                                                        items={[
                                                            {
                                                                type: 'item',
                                                                label: 'Cetak DPD',
                                                                onSelect: () => toast.info('Cetak DPD'),
                                                            },
                                                            {
                                                                type: 'item',
                                                                label: 'Cetak DPU',
                                                                onSelect: () => toast.info('Cetak DPU'),
                                                            },
                                                            {
                                                                type: 'item',
                                                                label: 'Nilai',
                                                                onSelect: () => handleNilai(remedial.id),
                                                            },
                                                            {
                                                                type: 'item',
                                                                label: 'Batalkan Finalisasi',
                                                                onSelect: () => toast.info('Batalkan Finalisasi'),
                                                            },
                                                        ]}
                                                    />
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    </Fragment>
                                ))}
                            </TableBody>
                        </Table>
                    </TableCard>
                    <PagePagination data={paginationData} />
                </CardContent>
            </Card>
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
