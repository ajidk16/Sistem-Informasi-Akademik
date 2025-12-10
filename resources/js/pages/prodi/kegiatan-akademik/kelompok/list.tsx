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
import { KegiatanResponse } from '@/types/prodi/kegiatan-akademik/kegiatan';
import { ProdiKelompok,InputProdiKelompok } from '@/types/prodi/kegiatan-akademik/kelompok';
import { ActionButton } from '@/components/action-button';
import { ComboboxField } from '@/components/shared/combobox-field';
import { fi } from 'date-fns/locale';

type Errors = Record<string, string>;
interface FiltersState {
    tahun_id: string;
    kegiatan_id: string;
    kampus_id: string;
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
    setup_kegiatan_akademik: KegiatanResponse[];
    kelompok: {
          data: ProdiKelompok[];
          links: KelasLink[];
          current_page: number,
          per_page: number;
    };
    currentPage: number;
    perPage: number;
}

const Index = ({kelompok,currentPage,perPage,setup_tahun_akademik,setup_kegiatan_akademik,setup_kampus} :  kelasProps) => {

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
    } = useForm<InputProdiKelompok>({
        id:0,
        kegiatan_id: '',
        kampus_id: '',
        tahun_id: '',
        nama: '',
        kapasitas_min: '',
        kapasitas_max: '',
        status: false, // default status is true
    });

      const filterConfigs: FilterConfig[] = [
        {
            id: 'tahun_id',
            label: 'Tahun Akademik',
            placeholder: 'Pilih Tahun Akademik',
            options: setup_tahun_akademik.map((tahun) => ({
                value: tahun.id.toString(),
                label: tahun.nama_tahun_akademik,
            })),
        },
       
        {
            id: 'kampus_id',
            label: 'Kampus',
            placeholder: 'Pilih Kampus',
            options: setup_kampus.map((kampus) => ({
                value: kampus.id.toString(),
                label: `${kampus.kode} - ${kampus.nama}`,
            })),
        },
         {
            id: 'kegiatan_id',
            label: 'Kegiatan',
            placeholder: 'Pilih Kegiatan',
            options: setup_kegiatan_akademik.map((kegiatan) => ({
                value: kegiatan.id.toString(),
                label: kegiatan.nama,
            })),
        },
       
    ];
     const [filters, setFilters] = useState({
            tahun_id: '',
            kegiatan_id: '',
            kampus_id: '',
        });

    const permissions = usePermissionsMap([
                'prodi.kegiatan-akademik.kelompok.update',
                'prodi.kegiatan-akademik.kelompok.delete',
            ]);
    const paginationData = mapPaginationData(kelompok);
    const error: Errors = _errors;
    const handleFilterChange = (filterName: keyof typeof filters, value: string) => {
        
        setData(filterName, value);
        setFilters((prevFilters) => ({
            ...prevFilters,
            [filterName]: value,
        }));
    }
    const onHandleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
         transform((data) => ({
            ...data,
            _method: idEdit ? 'put' : 'post',
        }));
        const options = {
            onSuccess: () => {
                toast.success(idEdit ? 'Kelompok berhasil diupdate' : 'Kelompok berhasil ditambahkan');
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
            post(route('prodi.kegiatan-akademik.kelompok.update', idEdit), options);
        } else {
           alert('idEdit is null, cannot update');
        }
    };

    // Fungsi untuk membuka modal edit dan set data form dari item yang dipilih
    const handleModalUpdate = (item: ProdiKelompok) => {
        setData({
            id: item.id,
            kegiatan_id: item.kegiatan_id,
            kampus_id: item.kampus_id ,
            tahun_id: item.tahun_id,
            nama:   item.nama,
            kapasitas_min: item.kapasitas_min ,
            kapasitas_max: item.kapasitas_max,
            status: item.status ? true : false,
        });
        filters.tahun_id = item.tahun_id.toString();
        filters.kampus_id = item.kampus_id.toString();
        filters.kegiatan_id = item.kegiatan_id.toString();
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
                <Link className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold border bg-secondary text-secondary-foreground hover:bg-secondary/80" href={route('prodi.kegiatan-akademik.kelompok.index')}><ArrowLeft />  Kembali</Link>


            </div>
             <div className="p-6">
                    <div className="mb-5">
                        <TableFilter
                            withFilterPage
                            currentPage={currentPage}
                            perPage={perPage}
                            url={route('prodi.kegiatan-akademik.kelompok.list')}
                            placeholder={"Cari kelompok..."}
                        />
                    </div>
                    <TableCard>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                <TableHead className="w-[10px] text-center">No</TableHead>
                                <TableHead>Nama</TableHead>
                                <TableHead>Tahun Akademik</TableHead>
                                <TableHead>Kegiatan</TableHead>
                                <TableHead>Kampus</TableHead>
                                <TableHead>Kapasitas Min</TableHead>
                                <TableHead>Kapasitas Max</TableHead>
                                <TableHead>Status</TableHead>

                                <TableHead className="w-[10px] text-center">Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {kelompok.data.length === 0 ? (
                                    <TableEmpty colSpan={8} message={'Data Kelompok'}/>
                                ) : (
                                    kelompok.data.map((item, index) => (
                                        <TableRow key={item.id}>
                                            <TableCell className="text-center">{++index + (kelompok.current_page - 1) * kelompok.per_page}</TableCell>
                                            <TableCell>{item.nama}</TableCell>
                                              <TableCell>{item.tahun?.tahun}</TableCell>
                                            <TableCell>{item.kegiatan?.nama}</TableCell>
                                            <TableCell>{item.kampus?.nama}</TableCell>
                                            <TableCell>{item.kapasitas_min}</TableCell>
                                            <TableCell>{item.kapasitas_max}</TableCell>
                                            <TableCell>
                                                <span className={`px-2 py-1 rounded-full text-xs ${item.status == true ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                    {item.status == true ? "Aktif" : "Non Aktif"}
                                                </span>
                                            </TableCell>
                                            <TableCell className="flex items-center justify-center gap-2">
                                            {(permissions['prodi.kegiatan-akademik.kelompok.update'] || permissions['baa.kelas.delete']) && (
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
                <DialogContent className="md:max-w-3xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Edit Kelas</DialogTitle>
                    </DialogHeader>
                   <form onSubmit={onHandleSubmit}>
                    <div className="grid grid-cols-1 mb-3 gap-4 md:grid-cols-1">
                        {filterConfigs.map((filter) => (
                            <ComboboxField
                                key={filter.id}
                                label={filter.label}
                                placeholder={filter.placeholder}
                                error={_errors[filter.id]}
                                options={filter.options}
                                value={filters[filter.id]}
                                onValueChange={(value) => handleFilterChange(filter.id, value)}
                                searchPlaceholder={ `Cari ${filter.label.toLowerCase()}...`}
                                emptyMessage={ ` ${filter.label.toLowerCase()} Tidak ditemukan`}
                            />
                        ))}
                    </div>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                        <Field
                            label="Nama Kelompok"
                            name="nama"
                            type="text"
                            placeholder="Masukkan nama Kampus"
                            value={data.nama}
                            setValue={(value) => setData('nama', value)}
                            error={error.nama}
                        />
                        <Field
                            label="Kapasitas Min"
                            name="kapasitas_min"
                            type="text"
                            placeholder="Masukkan Kapasitas Min"
                            value={data.kapasitas_min}
                            setValue={(value) => setData('kapasitas_min', value)}
                            error={error.kapasitas_min}
                        />
                        <Field
                            label="Kapasitas Max"
                            name="kapasitas_max"
                            type="text"
                            placeholder="Masukkan kapasitas Max"
                            value={data.kapasitas_max}
                            setValue={(value) => setData('kapasitas_max', value)}
                            error={error.kapasitas_max}
                        />
                        
                        <ToggleField
                            label="Status"
                            name="status"
                            checked={data.status}
                            onChange={(checked) => setData('status', checked)}
                            error={error.status}
                        />
                    </div>
                    <div className="mt-4 gap-3 flex ">
                        <Button variant="outline" type="button" onClick={() => setOpen(false)}>
                            Batal
                        </Button>
                        <Button variant="primary" type="submit">
                            {processing && <LoaderIcon size={16} />}
                             Perbarui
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
