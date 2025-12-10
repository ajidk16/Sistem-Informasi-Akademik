'use client';

import { Header } from '@/components/header';
import { FilterSelectInput,SelectOption } from '@/components/shared/filter-select-input';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';
import React, { useState } from 'react';
import {
    Table,
    TableBody,
    TableCard,
    TableCell,
    TableEmpty,
    TableFilter,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Field } from '@/components/shared/field';
import { ArrowLeft, LoaderIcon } from 'lucide-react';
import { toast } from 'sonner';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { Program } from '@/types/master-data/program';
import { Prodi } from '@/types/master-data/prodi';
import { Kampus } from '@/types/master-data/kampus';
import { Kelas, KelasLink } from '@/types/baa/kelas';
import { usePermissionsMap } from '@/utils/has-permissions';
import { mapPaginationData } from '@/utils/pagination-map';
import PagePagination from '@/components/page-pagination';
import { ToggleField } from '@/components/shared/toggle-field';

import { ActionButton } from '@/components/action-button';
type Errors = Record<string, string>;
interface FiltersState {
    program_id: string;
    prodi_id: string;
    kampus_id: string;
    tahun_id: string;

}

interface FilterConfig {
    id: keyof FiltersState;
    label: string;
    placeholder: string;
    options: SelectOption[];
}
interface kelasProps {

    setup_tahun_akademik: TahunAkademik[];
    setup_program : Program[];
    setup_prodi : Prodi[];
    setup_kampus : Kampus[];
    kelas: {
          data: Kelas[];
          links: KelasLink[];
          current_page: number,
          per_page: number;
    };
    currentPage: number;
    perPage: number;
}

const Index = ({kelas,currentPage,perPage,setup_tahun_akademik,setup_prodi,setup_program,setup_kampus} :  kelasProps) => {

    const [open, setOpen] = useState(false);
    // Tambahkan state idEdit untuk membedakan create/update
    const [idEdit, setIdEdit] = useState<string | null>(null);

    const {
        data,
        setData,
        processing,
        reset,
        post,
        transform,
        errors: _errors,
    } = useForm({
        nama: '',
        program_id: '',
        prodi_id: '',
        kampus_id: '',
        tahun_id: '',
        kapasitas_max: '',
        kapasitas_min: '',
        status: true as boolean, // default status is true
    });

     const filterConfigs: FilterConfig[] = [
        {
            id: 'program_id',
            label: 'Program',
            placeholder: 'Pilih Program',
            options: setup_program.map((program) => ({
                value: program.id.toString(),
                label: `${program.nama}`,
            })),
        },
        {
            id: 'prodi_id',
            label: 'Prodi',
            placeholder: 'Pilih Prodi',
            options: setup_prodi.map((prodi) => ({
                value: prodi.id.toString(),
                label: `${prodi.nama_prodi}`,
            })),
        },
        {
            id: 'kampus_id',
            label: 'Kampus',
            placeholder: 'Pilih Kampus',
            options: setup_kampus.map((kampus) => ({
                value: kampus.id.toString(),
                label: `${kampus.nama}`,
            })),
        },
        {
            id: 'tahun_id',
            label: 'Tahun Akademik',
            placeholder: 'Pilih Tahun Akademik',
            options: setup_tahun_akademik.map((tahun) => ({
                value: tahun.id.toString(),
                label: `${tahun.tahun}`,
            })),
        },
    ];

    const permissions = usePermissionsMap([
                'baa.kelas.create',
                'baa.kelas.update',
                'baa.kelas.delete',
            ]);
    const paginationData = mapPaginationData(kelas);
    const error: Errors = _errors;
    const onHandleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
         transform((data) => ({
            ...data,
            _method: idEdit ? 'put' : 'post',
        }));
        const options = {
            onSuccess: () => {
                toast.success(idEdit ? 'Kelas berhasil diupdate' : 'Kelas berhasil ditambahkan');
                reset();
                setOpen(false);
                setIdEdit(null);
            },
            onError: (errors: Errors) => {
                toast.error('Terjadi kesalahan saat menyimpan data', {
                    description: errors[Object.keys(errors)[0]],
                });
            },
            preserveScroll: true,
        };

        if (idEdit) {
            post(route('baa.kelas.update', idEdit), options);
        } else {
           alert('idEdit is null, cannot update');
        }
    };

    // Fungsi untuk membuka modal edit dan set data form dari item yang dipilih
    const handleModalUpdate = (item: Kelas) => {
        setData({
            nama: item.nama || '',
            program_id: item.program_id ? String(item.program_id) : '',
            prodi_id: item.prodi_id ? String(item.prodi_id) : '',
            kampus_id: item.kampus_id ? String(item.kampus_id) : '',
            tahun_id: item.tahun_id ? String(item.tahun_id) : '',
            kapasitas_max: item.kapasitas_max ? String(item.kapasitas_max) : '',
            kapasitas_min: item.kapasitas_min ? String(item.kapasitas_min) : '',
            status: item.status ? true : false,
        });
        setIdEdit(String(item.id));
        setOpen(true);
        document.body.style.pointerEvents = '';

    };

    return (
        <div className="bg-background">
            <Head title="List Kelas" />
            <div className="w-full">
                <Header title="List Kelas" subtitle="Gunakan filter untuk menampilkan data kelas" />
            </div>

            <div className="m-6 flex items-center justify-start gap-2">
                <Link className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold border bg-secondary text-secondary-foreground hover:bg-secondary/80" href={route('baa.pembagian-kelas.index')}><ArrowLeft />  Kembali</Link>


            </div>
             <div className="p-6">
                    <div className="mb-5">
                        <TableFilter
                            withFilterPage
                            currentPage={currentPage}
                            perPage={perPage}
                            url={route('baa.kelas.index')}
                            placeholder={"Cari Kelas..."}
                        />
                    </div>
                    <TableCard>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                <TableHead className="w-[10px] text-center">No</TableHead>
                                <TableHead>Nama</TableHead>
                                <TableHead>Tahun Akademik</TableHead>
                                <TableHead>Program</TableHead>
                                <TableHead>Prodi</TableHead>
                                <TableHead>Kampus</TableHead>
                                <TableHead>Kapasitas Min</TableHead>
                                <TableHead>Kapasitas Max</TableHead>
                                <TableHead>Status</TableHead>

                                <TableHead className="w-[10px] text-center">Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {kelas.data.length === 0 ? (
                                    <TableEmpty colSpan={8} message={'Data Kelas'}/>
                                ) : (
                                    kelas.data.map((item, index) => (
                                        <TableRow key={item.id}>
                                            <TableCell className="text-center">{++index + (kelas.current_page - 1) * kelas.per_page}</TableCell>
                                            <TableCell>{item.nama}</TableCell>
                                              <TableCell>{item.tahun_akademik?.tahun}</TableCell>
                                            <TableCell>{item.program?.nama}</TableCell>
                                            <TableCell>{item.prodi?.nama_prodi}</TableCell>
                                            <TableCell>{item.kampus?.nama}</TableCell>
   <TableCell>{item.kapasitas_min}</TableCell>
      <TableCell>{item.kapasitas_max}</TableCell>
                                            <TableCell>
                                                <span className={`px-2 py-1 rounded-full text-xs ${item.status == true ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                    {item.status == true ? "Aktif" : "Non Aktif"}
                                                </span>
                                            </TableCell>
                                            <TableCell className="flex items-center justify-center gap-2">
                                            {(permissions['baa.kelas.update'] || permissions['baa.kelas.delete']) && (
                                                <ActionButton
                                                    permissionPrefix="baa.kelas"
                                                    isModal={true}
                                                    actionEdit={() => handleModalUpdate(item)}

                                                />
                                            )}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableCard>

                    <PagePagination data={paginationData}/>
                </div>


            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="md:max-w-xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Edit Kelas</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={onHandleSubmit}>
                        <div className="grid grid-cols-1 gap-4">
                            <Field
                                label="Nama"
                                name="nama"
                                type="text"
                                placeholder="Masukkan Nama Kelas"
                                value={data.nama}
                                setValue={value => setData('nama', value)}
                                error={error.nama}
                            />
                            {filterConfigs.map((filter) => (
                                <FilterSelectInput
                                    key={filter.id}
                                    label={filter.label}
                                    placeholder={filter.placeholder}
                                    options={filter.options}
                                    value={data[filter.id]}
                                    onChange={value => setData(filter.id, value)}
                                    error={error[filter.id]}
                                />
                            ))}
                            <Field
                                label="Kapasitas Minimal"
                                name="kapasitas_min"
                                type="number"
                                placeholder="Masukkan Kapasitas Minimal"
                                value={data.kapasitas_min}
                                setValue={value => setData('kapasitas_min', String(value))}
                                error={error.kapasitas_min}
                            />
                            <Field
                                label="Kapasitas Maksimal"
                                name="kapasitas_max"
                                type="number"
                                placeholder="Masukkan Kapasitas Maksimal"
                                value={data.kapasitas_max}
                                setValue={value => setData('kapasitas_max', String(value))}
                                error={error.kapasitas_max}
                            />

                            <div className="flex flex-col gap-2">
                                 <ToggleField
                                    label="Status"
                                    name="status"
                                    checked={data.status}
                                    onChange={(checked) => setData('status', checked)}
                                    error={error.status}
                                />
                            </div>
                        </div>
                        <div className="mt-6 flex  gap-2">
                            <Button  variant="outline" type="button"   onClick={() => setOpen(false)}>Batal</Button>
                            <Button variant="primary"  disabled={processing} type="submit">
                                {processing && <LoaderIcon size={16} />}
                                Simpan
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
