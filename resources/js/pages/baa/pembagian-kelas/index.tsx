'use client';

import { Header } from '@/components/header';
import { FilterSelectInput,SelectOption } from '@/components/shared/filter-select-input';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';
import React, { useState } from 'react';
import Section1 from './section1';
import Section2 from './section2';
import { Field } from '@/components/shared/field';
import { ToggleField } from '@/components/shared/toggle-field';
import { LoaderIcon } from 'lucide-react';
import { toast } from 'sonner';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { Program } from '@/types/master-data/program';
import { Prodi } from '@/types/master-data/prodi';
import { Kampus } from '@/types/master-data/kampus';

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

}
const Index = ({setup_tahun_akademik,setup_prodi,setup_program,setup_kampus} :  kelasProps) => {

    const [open, setOpen] = useState(false);

    const {
        data,
        setData,
        processing,
        reset,
        post,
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

    const error: Errors = _errors;
    const onHandleSubmitKelas = (e: React.FormEvent) => {
        e.preventDefault();

        const options = {
            onSuccess: () => {
                toast.success('Kelas berhasil ditambahkan');
                reset();
            },
            onError: (errors: Errors) => {
                toast.error('Terjadi kesalahan saat menyimpan kegiatan', {
                    description: errors[Object.keys(errors)[0]],
                });
            },
            preserveScroll: true,
        };
        post(route('baa.kelas.store'), options);
    };

    return (
        <div className="bg-background">
            <Head title="Pembagian Kelas" />
            <div className="w-full">
                <Header title="Pembagian Kelas" subtitle="Gunakan filter untuk menampilkan data mahasiswa" />
            </div>

            <div className="m-6 flex items-center justify-start gap-2">
                <Button onClick={() => setOpen(true)}>Tambah Kelas</Button>
                <Link href={route('baa.kelas.index')} className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold border bg-secondary text-secondary-foreground hover:bg-secondary/80">
                    Tampilkan List Kelas
                </Link>
                {/* <Button variant="outline">Kelaskan Otomatis</Button> */}
            </div>

            <div className="m-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                <Section1 />
                <Section2 />
            </div>
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="md:max-w-xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Tambah Kelas</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={onHandleSubmitKelas}>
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
                            <Button variant="primary" disabled={processing} type="submit">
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
