import { ActionButton } from '@/components/action-button';
import { Header } from '@/components/header';
import PagePagination from '@/components/page-pagination';
import { Field } from '@/components/shared/field';
import { FilterSelectInput, SelectOption } from '@/components/shared/filter-select-input';
import { ComboboxField } from '@/components/shared/combobox-field';
import TextareaField from '@/components/shared/textarea-field';
import { ToggleField } from '@/components/shared/toggle-field';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Table, TableBody, TableCard, TableCell, TableEmpty, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { PageProps } from '@/types/index';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { BiayaPotonganMahasiswa, BiayaPotonganMahasiswaLink } from '@/types/master-data/biaya/biaya-potongan-mahasiswa';
import { Prodi } from '@/types/master-data/prodi';
import { Program } from '@/types/master-data/program';
import { mapPaginationData, showSwal, usePermissionsMap } from '@/utils';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { CheckCircle2, Edit, LoaderCircle, PlusCircle, X } from 'lucide-react';
import React, { useCallback, useState } from 'react';
import BiayaTabs from '../biayaTabs';

interface FiltersState {
    prodi: string;
    program: string;
}

interface FilterConfig {
    id: keyof FiltersState;
    label: string;
    placeholder: string;
    options: SelectOption[];
}
interface IndexProps extends PageProps {
    biayaPotonganMahasiswa: {
        data: BiayaPotonganMahasiswa[];
        links: BiayaPotonganMahasiswaLink[];
        current_page: number;
        per_page: number;
    };
    prodi: Prodi[];
    program: Program[];
    currentPage: number;
    perPage: number;
    setup_tahun_akademik: TahunAkademik[];
}
export default function Index() {
    const [open, setOpen] = useState(false);
    const { biayaPotonganMahasiswa, prodi, program, currentPage, perPage, setup_tahun_akademik } = usePage<IndexProps>().props;
    console.log(biayaPotonganMahasiswa);
    const handleClose = () => {
        setOpen(false);
    };

    const [filters, setFilters] = useState({
        prodi: new URLSearchParams(window.location.search).get('prodi_id') || '',
        program: new URLSearchParams(window.location.search).get('program_id') || '',
    });

    const {
        data,
        setData,
        post,
        processing,
        reset,
        transform,
        errors: _errors,
    } = useForm({
        id: 0,
        kode_tahun: '',
        kode_sk: '',
        nama: '',
        catatan: '',
        default: false as boolean,
        bipot: false as boolean,
        batas_konfirmasi_bayar: 0 as number,
        batas_bayar_uts: 0 as number,
        batas_bayar_uts_nominal: 0 as number,
        batas_bayar_uas: 0 as number,
        batas_bayar_uas_nominal: 0 as number,
        prodi_id: 0,
        program_id: 0,
        status: false as boolean,
        isUpdate: false as boolean,
    });

    const paginationData = mapPaginationData(biayaPotonganMahasiswa);

    const permissions = usePermissionsMap([
        'master-data.biaya.mahasiswa.create',
        'master-data.biaya.mahasiswa.update',
        'master-data.biaya.mahasiswa.delete',
    ]);

    const storeData = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        transform((data) => ({
            ...data,
            _method: data.isUpdate ? 'put' : 'post',
        }));

        const url = data.isUpdate
            ? route('master-data.biaya-potongan.mahasiswa.update', data.id)
            : route('master-data.biaya-potongan.mahasiswa.store');

        post(url, {
            onSuccess: () => {
                setOpen(false);

                showSwal({
                    title: 'Success!',
                    text: `Data ${data.isUpdate ? 'updated' : 'created'} successfully!`,
                    icon: 'success',
                    showConfirmButton: false,
                    timer: 1500,
                });
                reset();
            },
        });
    };
    const handleFilterChange = (filterName: keyof typeof filters, value: string) => {
        setFilters((prevFilters) => ({
            ...prevFilters,
            [filterName]: value,
        }));
        // Jika select prodi diubah, assign ke form data
        if (filterName === 'prodi') {
            setData('prodi_id', Number(value));
        }
        // Jika select program diubah, assign ke form data
        if (filterName === 'program') {
            setData('program_id', Number(value));
        }
    };
    const handleModalUpdate = (item: BiayaPotonganMahasiswa) => {
        setData({
            id: item.id,
            kode_tahun: item.kode_tahun,
            kode_sk: item.kode_sk,
            nama: item.nama,
            catatan: item.catatan,
            default: Boolean(item.default),
            bipot: Boolean(item.bipot),
            batas_konfirmasi_bayar: Number(item.batas_konfirmasi_bayar),
            batas_bayar_uts: Number(item.batas_bayar_uts),
            batas_bayar_uts_nominal: Number(item.batas_bayar_uts_nominal),
            batas_bayar_uas: Number(item.batas_bayar_uas),
            batas_bayar_uas_nominal: Number(item.batas_bayar_uas_nominal),
            prodi_id: Number(item.prodi_id),
            program_id: Number(item.program_id),
            status: Boolean(item.status),
            isUpdate: true,
        });
        setOpen(true);
        document.body.style.pointerEvents = '';
    };

    const handleFilterForm = useCallback(() => {
        const params: {
            prodi_id?: string;
            program_id?: string;
        } = {};
        params.prodi_id = filters.prodi;
        params.program_id = filters.program;

        router.get(window.location.pathname, params, { preserveState: true, replace: true });
    }, [filters, currentPage, perPage]);

    const filterConfigs: FilterConfig[] = [
        {
            id: 'prodi',
            label: 'Prodi',
            placeholder: 'Pilih Prodi',
            options: prodi.map((item) => ({
                value: item.id.toString(),
                label: item.nama_prodi,
            })),
        },
        {
            id: 'program',
            label: 'Program',
            placeholder: 'Pilih Program',
            options: program.map((item) => ({
                value: item.id.toString(),
                label: `${item.kode} - ${item.nama}`,
            })),
        },
    ];
    return (
        <div>
            <Head title="Biaya & Potongan Mahasiswa" />
            <div className="w-full">
                <Header title="Biaya & Potongan Mahasiswa" subtitle="Halaman ini digunakan untuk mengelola data biaya & potongan mahasiswa." />
                <div className="mb-4 border-b border-gray-200 p-6">
                    <BiayaTabs active={route().current() || ''} />
                </div>
                <Card className="m-6">
                    <CardContent>
                        <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                            <div>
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
                                                searchPlaceholder={`Cari ${filter.label.toLowerCase()}...`}
                                                emptyMessage={`${filter.label.toLowerCase()} Tidak ditemukan`}
                                            />
                                    </div>
                                ))}
                            </div>
                        </div>
                        <Button onClick={handleFilterForm}>Tampilkan</Button>
                    </CardContent>
                </Card>
                <div className="w-full">
                    <div className="p-6">
                        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                            {permissions['master-data.biaya.mahasiswa.create'] && (
                                <Button variant="outline" disabled={!data.prodi_id || !data.program_id} onClick={() => setOpen(true)}>
                                    <PlusCircle className="size-4" /> <span className="hidden sm:inline-flex">Biaya Mahasiswa</span>
                                </Button>
                            )}
                        </div>
                        <TableCard>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[10px] text-center">No</TableHead>
                                        <TableHead>Tahun</TableHead>
                                        <TableHead>Nama Master</TableHead>
                                        <TableHead className="text-center">Default</TableHead>
                                        <TableHead className="text-center">Satus</TableHead>

                                        <TableHead className="w-[10px] text-center">Aksi</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {biayaPotonganMahasiswa.data.length === 0 ? (
                                        <TableEmpty colSpan={5} message="data Biaya Potongan" />
                                    ) : (
                                        biayaPotonganMahasiswa.data.map((item, index) => (
                                            <TableRow key={item.id}>
                                                <TableCell className="text-center">
                                                    {++index + (biayaPotonganMahasiswa.current_page - 1) * biayaPotonganMahasiswa.per_page}
                                                </TableCell>
                                                <TableCell>{item?.tahun_akademik?.tahun}</TableCell>
                                                <TableCell className="flex items-center gap-2">
                                                    <Link href={route('master-data.biaya-potongan.mahasiswa.update', item.id)}>
                                                        <Edit size={16} />
                                                    </Link>
                                                    {item.nama}
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex justify-center space-x-2">
                                                        {item.default ? <CheckCircle2 className="text-green-500" /> : <X className="text-red-600" />}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex justify-center space-x-2">
                                                        {item.status ? <CheckCircle2 className="text-green-500" /> : <X className="text-red-600" />}
                                                    </div>
                                                </TableCell>
                                                <TableCell className="flex items-center justify-center gap-2">
                                                    {(permissions['master-data.biaya.mahasiswa.update'] ||
                                                        permissions['master-data.biaya.mahasiswa.delete']) && (
                                                        <ActionButton
                                                            permissionPrefix="master-data.biaya.mahasiswa"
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
                        <PagePagination data={paginationData} />
                    </div>
                </div>
            </div>
            <Dialog open={open} onOpenChange={handleClose}>
                <DialogContent className="sm:max-w-xl">
                    <DialogHeader>
                        <DialogTitle>Tambah Master Biaya & Potongan</DialogTitle>
                    </DialogHeader>
                    <ScrollArea className="max-h-[80svh] overflow-hidden">
                        <form onSubmit={storeData}>
                            <div className="flex flex-col gap-4 pr-2">
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <Field
                                        label="Kode Tahun"
                                        name="kode_tahun"
                                        type="text"
                                        placeholder="Masukkan kode tahun"
                                        value={data.kode_tahun}
                                        setValue={(value) => setData('kode_tahun', value)}
                                        error={_errors.kode_tahun}
                                    />
                                    {/* <FilterSelectInput
                                        label="Kode Tahun"
                                        name="kode_tahun"
                                        placeholder="Pilih Kode Tahun"
                                        options={setup_tahun_akademik.map((item) => ({
                                            value: item.id.toString(),
                                            label: `${item.nama_tahun_akademik}`,
                                        }))}
                                        value={data.kode_tahun}
                                        onChange={(value) => setData('kode_tahun', value)}
                                        error={_errors.kode_tahun}
                                    /> */}
                                    <Field
                                        label="Kode SK"
                                        name="kode_sk"
                                        type="text"
                                        placeholder="Masukkan kode SK"
                                        value={data.kode_sk}
                                        setValue={(value) => setData('kode_sk', value)}
                                        error={_errors.kode_sk}
                                    />
                                </div>
                                <Field
                                    label="Nama Master"
                                    name="nama"
                                    type="text"
                                    placeholder="Masukkan nama"
                                    value={data.nama}
                                    setValue={(value) => setData('nama', value)}
                                    error={_errors.nama}
                                />
                                <TextareaField
                                    label="Catatan"
                                    name="catatan"
                                    value={data.catatan}
                                    setValue={(e) => setData('catatan', e)}
                                    placeholder="Type your message here."
                                />
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <ToggleField
                                        label="Default"
                                        name="default"
                                        checked={data.default}
                                        onChange={() => setData('default', !data.default)}
                                        error={_errors.default}
                                    />
                                    <ToggleField
                                        label="Ada Bipot"
                                        name="bipot"
                                        checked={data.bipot}
                                        onChange={() => setData('bipot', !data.bipot)}
                                        error={_errors.bipot}
                                    />
                                </div>
                                <Field
                                    label="Batas Konfirmasi Bayar"
                                    name="batas_konfirmasi_bayar"
                                    type="number"
                                    placeholder="Masukkan batas konfirmasi"
                                    value={data.batas_konfirmasi_bayar}
                                    setValue={(value) => setData('batas_konfirmasi_bayar', Number(value))}
                                    error={_errors.batas_konfirmasi_bayar}
                                />
                                <div>
                                    <Label>Batas Bayar Tengah Semester</Label>
                                    <div className="mt-2 grid grid-cols-1 items-center gap-4 sm:grid-cols-2">
                                        <div className="flex items-center gap-1.5 text-sm">
                                            <Field
                                                name="batas_bayar_uts"
                                                type="number"
                                                placeholder="Masukkan persen"
                                                value={data.batas_bayar_uts}
                                                setValue={(value) => setData('batas_bayar_uts', Number(value))}
                                                error={_errors.batas_bayar_uts}
                                            />
                                            <span>%</span>
                                            <span>atau</span>
                                        </div>
                                        <div>
                                            <Field
                                                name="batas_bayar_uts_nominal"
                                                type="number"
                                                placeholder="Masukkan nominal"
                                                value={data.batas_bayar_uts_nominal}
                                                setValue={(value) => setData('batas_bayar_uts_nominal', Number(value))}
                                                error={_errors.batas_bayar_uts_nominal}
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <Label>Batas Bayar Akhir Semester</Label>
                                    <div className="mt-2 grid grid-cols-1 items-center gap-4 sm:grid-cols-2">
                                        <div className="flex items-center gap-1.5 text-sm">
                                            <Field
                                                name="batas_bayar_uas"
                                                type="number"
                                                placeholder="Masukkan persen"
                                                value={data.batas_bayar_uas}
                                                setValue={(value) => setData('batas_bayar_uas', Number(value))}
                                                error={_errors.batas_bayar_uas}
                                            />
                                            <span>%</span>
                                            <span>atau</span>
                                        </div>
                                        <div>
                                            <Field
                                                name="batas_bayar_uas_nominal"
                                                type="number"
                                                placeholder="Masukkan nominal"
                                                value={data.batas_bayar_uas_nominal}
                                                setValue={(value) => setData('batas_bayar_uas_nominal', Number(value))}
                                                error={_errors.batas_bayar_uas_nominal}
                                            />
                                        </div>
                                    </div>
                                </div>
                                <ToggleField
                                    label="Status"
                                    name="status"
                                    checked={data.status}
                                    onChange={() => setData('status', !data.status)}
                                    error={_errors.status}
                                />
                            </div>
                            <div className="mt-5 flex space-x-2">
                                <Button variant="outline" type="button" onClick={() => setOpen(false)}>
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={processing}>
                                    {processing ? <LoaderCircle className="animate-spin" /> : ''} Simpan Data
                                </Button>
                            </div>
                        </form>
                    </ScrollArea>
                </DialogContent>
            </Dialog>
        </div>
    );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
