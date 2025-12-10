'use client';

import { Header } from '@/components/header';
import { SelectOption } from '@/components/shared/filter-select-input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader } from '@/components/ui/dialog';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { usePage } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Prodi } from '@/types/master-data/prodi';
import { Kampus } from '@/types/master-data/kampus';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { ComboboxField } from '@/components/shared/combobox-field';
import React, { useState } from 'react';
import { AsyncComboboxField } from '@/components/shared/async-combobox-field';
import { StatusMahasiswa } from '@/types/master-data/referensi/status-mahasiswa';

interface FiltersState {
    tahun_akademik_id: string;
    kampus_id: string;
    prodi_id: string;
    status_mahasiswa_id: string;
    mahasiswa_id: string;
}

interface FilterConfig {
    id: keyof FiltersState;
    label: string;
    placeholder: string;
    options: SelectOption[];
}

interface IndexProps extends PageProps {
    setup_status_mahasiswa: StatusMahasiswa[];
    setup_prodi: Prodi[];
    setup_kampus: Kampus[];
    setup_tahun_akademik: TahunAkademik[];
}

const Index = () => {
    const { setup_status_mahasiswa, setup_prodi, setup_kampus, setup_tahun_akademik } = usePage<IndexProps>().props;
    const [open, setOpen] = useState(false);
    const [filters, setFilters] = useState<FiltersState>({
        tahun_akademik_id: new URLSearchParams(window.location.search).get('tahun_akademik_id') || localStorage.getItem('tahun_akademik_id') || '',
        kampus_id: new URLSearchParams(window.location.search).get('kampus_id') || localStorage.getItem('kampus_id') || '',
        prodi_id: new URLSearchParams(window.location.search).get('prodi_id') || localStorage.getItem('prodi_id') || '',
        status_mahasiswa_id: new URLSearchParams(window.location.search).get('status_mahasiswa_id') || localStorage.getItem('status_mahasiswa_id') || '',
        mahasiswa_id: new URLSearchParams(window.location.search).get('mahasiswa_id') || localStorage.getItem('mahasiswa_id') || '',
    });

    const handleFilterChange = (filterName: keyof typeof filters, value: string) => {
        setFilters((prevFilters) => ({
            ...prevFilters,
            [filterName]: value,
        }));
    };

    const handleMahasiswaSelect = (mahasiswaId: string) => {
        setSelectedMahasiswa(mahasiswaId);
        setFilters((prev) => ({ ...prev, mahasiswa_id: mahasiswaId }));
    };

    const [selectedMahasiswa, setSelectedMahasiswa] = useState<string>(new URLSearchParams(window.location.search).get('mahasiswa_id') || '');

    const onShowClick = () => {
        // preserve URL params

        setOpen(true);
    };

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
            id: 'status_mahasiswa_id',
            label: 'Status Mahasiswa',
            placeholder: 'Pilih Status Mahasiswa',
            options: setup_status_mahasiswa.map((f) => ({
                value: f.id.toString(),
                label: `${f.nama}`,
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

    return (
        <div className="bg-background">
            <Head title="Proses IPK Semester" />
            <div className="w-full">
                <Header title="Proses IPK Semester" subtitle="Gunakan filter untuk menampilkan data mahasiswa" />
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
                                    searchPlaceholder={ `Cari ${filter.label.toLowerCase()}...`}
                                    emptyMessage={ ` ${filter.label.toLowerCase()} Tidak ditemukan`}
                                />
                        ))}
                    </div>

                    <div className="my-4">
                         <AsyncComboboxField
                                label="Mahasiswa"
                                placeholder="Cari mahasiswa berdasarkan NIM atau nama..."
                                endpoint="/api/v1/master-data/mahasiswa/search"
                                value={selectedMahasiswa}
                                onChange={handleMahasiswaSelect}
                                searchPlaceholder="Ketik NIM atau nama mahasiswa..."
                                emptyMessage="Mahasiswa tidak ditemukan"
                            />
                    </div>

                    <Button variant="outline" onClick={onShowClick}>
                        Proses IPK
                    </Button>
                </CardContent>
            </Card>
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent>
                    <DialogHeader>
                        <h2 className="text-lg font-semibold">Konfirmasi Proses IPK</h2>
                        <p className="text-sm text-muted-foreground">Pastikan filter yang dipilih sudah benar sebelum memproses IPK mahasiswa.</p>
                    </DialogHeader>
                    <div className="mt-6 space-y-2 text-sm">
                        {filterConfigs.map((filter) => (
                            <div key={filter.id} className="flex justify-start gap-x-2">
                                <span className="text-muted-foreground">{filter.label}:</span>
                                <span className="font-medium capitalize">{filters[filter.id] || '-'}</span>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6 flex  gap-2">
                        <Button variant="outline" onClick={() => setOpen(false)}>
                            Batal
                        </Button>
                        <Button
                            variant="default"
                            onClick={() => {
                                console.log('IPK processed with filters:', filters);
                                // setOpen(false);
                            }}
                        >
                            Proses Sekarang
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
