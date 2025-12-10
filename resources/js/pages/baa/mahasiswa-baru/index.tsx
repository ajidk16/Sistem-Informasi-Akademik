'use client';

import { Header } from '@/components/header';
import { SelectOption } from '@/components/shared/filter-select-input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCard, TableCell, TableFilter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { PageProps } from '@/types';
import { Kampus } from '@/types/master-data/kampus';
import { Program } from '@/types/master-data/program';
import { Prodi } from '@/types/master-data/prodi';
import { FormulirPmb } from '@/types/kapmb/setup-pmb/formulir-pmb';
import { ComboboxField } from '@/components/shared/combobox-field';
import { Head, router, usePage } from '@inertiajs/react';
import { ChevronDown, ChevronUp, Download, Edit } from 'lucide-react';
import React, { Fragment, useCallback, useState } from 'react';
import { PmbFormulir,PmbFormulirLink } from '@/types/pmb/formulir-pmb';
import PagePagination from "@/components/page-pagination";
import { mapPaginationData } from '@/utils/pagination-map';

interface FiltersState {
    formulir_id: string;
    kampus_id: string;
    prodi_id: string;
    program_id: string;
}

interface FilterConfig {
    id: keyof FiltersState;
    label: string;
    placeholder: string;
    options: SelectOption[];
}

interface IndexProps extends PageProps {
    program: Program[];
    kampus: Kampus[];
    prodi: Prodi[];
    formulir: FormulirPmb[];
    pmb: {
        data: PmbFormulir[];
        links: PmbFormulirLink[];
        current_page: number,
        per_page: number;
    };

}


const Index = () => {
    const { program,prodi,kampus,formulir,pmb } = usePage<IndexProps>().props;


    const [filters, setFilters] = useState({
        formulir_id:  new URLSearchParams(window.location.search).get('formulir_id') || localStorage.getItem('formulir_id'),
        kampus_id:  new URLSearchParams(window.location.search).get('kampus_id') || localStorage.getItem('kampus_id'),
        prodi_id:  new URLSearchParams(window.location.search).get('prodi_id') || localStorage.getItem('prodi_id'),
        program_id:  new URLSearchParams(window.location.search).get('program_id') || localStorage.getItem('program_id'),
    });

     const paginationData = mapPaginationData(pmb);

    const [openRowId, setOpenRowId] = useState<number | null>(null);

    const handleToggleRow = (rowId: number) => {
        setOpenRowId((prev) => (prev === rowId ? null : rowId));
    };

    const handleFilterChange = (filterName: keyof typeof filters, value: string) => {
        setFilters((prevFilters) => ({
            ...prevFilters,
            [filterName]: value,
        }));


    };

    const handleFilterForm = useCallback(() => {
        const searchParams = new URLSearchParams();
        Object.entries(filters).forEach(([key, val]) => {
            if (val && val !== '') {
                searchParams.set(key, val);
            }
            console.log(key, val);
        });

        router.get(window.location.pathname, Object.fromEntries(searchParams), {
            preserveState: true,
            replace: true,
        });
    }, [filters]);

    // Export handler: build export URL including current filters and open it to trigger download
    const handleExport = useCallback(() => {
        const searchParams = new URLSearchParams();
        Object.entries(filters).forEach(([key, val]) => {
            if (val && val !== '') searchParams.set(key, val as string);
        });
        const qs = searchParams.toString();
        const url = route('baa.mahasiswa-baru.export') + (qs ? `?${qs}` : '');
        // open in new tab so browser handles the download
        window.open(url, '_blank');
    }, [filters]);

    const filterConfigs: FilterConfig[] = [
        {
            id: 'formulir_id',
            label: 'Formulir',
            placeholder: 'Pilih Formulir',
            options: formulir.map((formul) => ({
                value: formul.id.toString(),
                label: `${formul.nama}`,
            })),
        },
        {
            id: 'kampus_id',
            label: 'Kampus',
            placeholder: 'Pilih Kampus',
            options: kampus.map((kamp) => ({
                value: kamp.id.toString(),
                label: `${kamp.nama}`,
            })),
        },
        {
            id: 'prodi_id',
            label: 'Prodi',
            placeholder: 'Pilih Prodi',
            options: prodi.map((pro) => ({
                value: pro.id.toString(),
                label: `${pro.nama_prodi}`,
            })),
        },
        {
            id: 'program_id',
            label: 'Program',
            placeholder: 'Pilih Program',
            options: program.map((prog) => ({
                value: prog.id.toString(),
                label: `${prog.nama}`,
            })),
        },
    ];

    const totalColumns = 11;

    return (
        <div className="bg-background">
            <Head title="Mahasiswa Baru" />
            <div className="w-full">
                <Header title="Mahasiswa Baru" subtitle="Gunakan filter untuk menampilkan data mahasiswa" />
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
                                value={filters[filter.id] || ''}
                                onChange={(value) => handleFilterChange(filter.id, value)}
                                searchPlaceholder={`Cari ${filter.label.toLowerCase()}...`}
                                emptyMessage={`${filter.label.toLowerCase()} Tidak ditemukan`}
                            />
                        ))}

                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" onClick={handleFilterForm}>
                            Tampilkan
                        </Button>
                        <Button variant="outline" onClick={handleExport}>
                           <Download/> Excel
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <Card className="m-6">
                <CardContent className="-mt-4">
                    <TableFilter
                        withFilterPage={true}
                        currentPage={1}
                        perPage={10}
                        url={route('baa.mahasiswa-baru.index')}
                        placeholder="Cari mahasiswa..."
                    />
                    <TableCard className="mt-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-8">#</TableHead>
                                    <TableHead>PMB</TableHead>
                                    <TableHead>NIM</TableHead>
                                    <TableHead>Prodi</TableHead>
                                    <TableHead>Nama</TableHead>
                                    <TableHead>Status Awal</TableHead>
                                    <TableHead>Kelulusan PMB</TableHead>
                                    <TableHead>Formulir</TableHead>
                                    <TableHead>Program</TableHead>
                                    <TableHead>Kampus</TableHead>
                                    <TableHead>Bipot</TableHead>
                                    <TableHead>Bayar</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {pmb.data.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={totalColumns}>
                                            <div className="flex items-center justify-center">
                                                <p className="text-sm text-muted-foreground">
                                                    Tidak ada data
                                                </p>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                )}
                                {pmb.data.map((pm) => (
                                    <Fragment key={pm.id}>
                                        <TableRow className="cursor-pointer hover:bg-muted/50">
                                            <TableCell className="text-center">
                                                <div className="flex items-center justify-center gap-2">
                                                    <Button variant="outline" size="icon" onClick={() => handleToggleRow(pm.id)}>
                                                        {openRowId === pm.id ? (
                                                            <ChevronUp className="h-4 w-4" />
                                                        ) : (
                                                            <ChevronDown className="h-4 w-4" />
                                                        )}
                                                    </Button>
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        onClick={() => router.get(route('baa.mahasiswa-baru.edit', pm.id))}
                                                    >
                                                        <Edit size={16} />
                                                    </Button>
                                                </div>
                                            </TableCell>
                                            <TableCell>{pm.nopmb}</TableCell>
                                            <TableCell className="font-medium">{pm.mahasiswa?.nim ?? ''}</TableCell>
                                            <TableCell>{pm.prodi?.nama_prodi ?? ''}</TableCell>
                                            <TableCell>{pm.nama ?? ''}</TableCell>
                                            <TableCell>{pm.status_awal.nama ?? ''}</TableCell>
                                            <TableCell>{pm.prodi_id ?? ''}</TableCell>
                                            <TableCell>{pm.prodi_id ?? ''}</TableCell>
                                            <TableCell>{pm.program.nama ?? ''}</TableCell>
                                            <TableCell>{pm.kampus?.nama ?? ''}</TableCell>
                                            <TableCell>{pm.prodi_id ?? ''}</TableCell>
                                            <TableCell>{pm.prodi_id ?? ''}</TableCell>
                                        </TableRow>

                                        {openRowId === pm.id && (
                                            <TableRow className="bg-muted hover:bg-muted">
                                                <TableCell colSpan={totalColumns} className="p-4">
                                                    <Accordion type="single" collapsible defaultValue="item-1">
                                                        <AccordionItem value="item-1">
                                                            <AccordionTrigger className="font-semibold">Informasi Kontak & Alamat</AccordionTrigger>
                                                            <AccordionContent>
                                                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                                                    <div className="flex flex-col">
                                                                        <span className="text-xs font-medium text-muted-foreground">Email</span>
                                                                        <span>{pm.biodata?.email ?? '-'}</span>
                                                                    </div>
                                                                    <div className="flex flex-col">
                                                                        <span className="text-xs font-medium text-muted-foreground">Telepon</span>
                                                                        <span>{pm.biodata?.whatsapp ?? '-'}</span>
                                                                    </div>
                                                                    <div className="col-span-full flex flex-col">
                                                                        <span className="text-xs font-medium text-muted-foreground">Alamat</span>
                                                                        <span>{pm.biodata?.alamat ?? '-'}</span>
                                                                    </div>
                                                                </div>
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
                      <PagePagination data={paginationData}/>
                </CardContent>
            </Card>
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
