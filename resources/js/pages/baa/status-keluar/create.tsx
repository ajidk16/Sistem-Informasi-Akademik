import { Field } from '@/components/shared/field';
import { FilterSelectInput } from '@/components/shared/filter-select-input';
import { AsyncComboboxField } from '@/components/shared/async-combobox-field';
import { Section } from '@/components/shared/section';
import { SingleDateField } from '@/components/shared/single-date-field';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Head, Link, usePage } from '@inertiajs/react';
import { Header } from "@/components/header";
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { ArrowLeft, LoaderIcon } from 'lucide-react';
import React from 'react';
import { PageProps } from '@/types';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { StatusMahasiswa } from '@/types/master-data/referensi/status-mahasiswa';
import { toast } from 'sonner';
import { useForm } from '@inertiajs/react';
import axios from 'axios';

interface CreateProps extends PageProps {
    setup_tahun_akademik: TahunAkademik[];
    setup_status_mahasiswa: StatusMahasiswa[];
}

// Define the payload structure for Status Keluar


const Create = () => {
    const { setup_tahun_akademik, setup_status_mahasiswa } = usePage<CreateProps>().props;

    // Initialize Inertia useForm with correct fields
    const {
        data,
        setData,
        processing,
        reset,
        post,
        errors: _errors,
    } = useForm({
        mahasiswa_id: '',
        status_mahasiswa_lama: '',
        status_mahasiswa_id: '',
        tahun_akademik_id: '',
        sk_tanggal: '',
        sk: '',
        perihal: '',
        no_ijazah: '',
        pejabat: '',
        jabatan: '',
        keterangan: '',
    });

    const handleMahasiswaSelect = (mahasiswaId: string) => {
        setData('mahasiswa_id', mahasiswaId);
        setData('status_mahasiswa_lama', ''); // Reset status lama when selecting new mahasiswa


        axios.get(`/api/v1/master-data/mahasiswa/${mahasiswaId}`)
            .then(response => {
                const mahasiswa = response.data;
                setData('status_mahasiswa_lama', mahasiswa.status || '-');
            })
            .catch(error => {
                console.error('Error fetching mahasiswa details:', error);

                setData('status_mahasiswa_lama', '');
            }
        );
        // TODO: Populate selectedMahasiswa details dynamically based on API selection

    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const options = {
            onSuccess: () => {
                toast.success('Status Keluar berhasil ditambahkan');
                reset();
            },
            onError: (errors: Record<string, string>) => {
                const firstKey = Object.keys(errors)[0];
                toast.error('Terjadi kesalahan saat menyimpan Status Keluar', {
                    description: firstKey ? errors[firstKey] : undefined,
                });
            },
            preserveScroll: true,
        };
        post(route('baa.status-keluar.store'), options);
    };

    return (
        <>
             <Head title="Status Keluar" />
             <div className="w-full">
                 <Header
                        title="Tambah Status Keluar"
                        subtitle={`Menambahkan Status Keluar Baru`}
                    >
                    <Button asChild variant='outline'>
                        <Link href={route('baa.status-keluar.index')}>
                            <ArrowLeft className="size-4"/> <span className="hidden sm:inline-flex">Kembali</span>
                        </Link>
                    </Button>
                </Header>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <Card className="m-6">

                        <CardContent>

                            <Section title="Ubah Menjadi">
                                 <div className="grid grid-cols-1 gap-4 mb-5 sm:grid-cols-1">
                                    <AsyncComboboxField
                                        label="Mahasiswa"
                                        placeholder="Cari mahasiswa berdasarkan NIM atau nama..."
                                        endpoint="/api/v1/master-data/mahasiswa/search"
                                        value={data.mahasiswa_id}
                                        onValueChange={handleMahasiswaSelect}
                                        searchPlaceholder="Ketik NIM atau nama mahasiswa..."
                                        emptyMessage="Mahasiswa tidak ditemukan"
                                    />
                                </div>
                                 <div className="grid grid-cols-1 mb-5 gap-4 sm:grid-cols-2">
                                    <Field
                                        label="Status Lama"
                                        name="status_mahasiswa_lama"
                                        type="text"
                                        placeholder="Status akan terisi otomatis"
                                        value={data.status_mahasiswa_lama}
                                        setValue={(value) => setData('status_mahasiswa_lama', value)}
                                        disabled={true}
                                    />
                                     <FilterSelectInput
                                        label="Ubah Menjadi"
                                        placeholder="Pilih Status "
                                        options={setup_status_mahasiswa.map((status) => ({
                                            value: status.id.toString(),
                                            label: status.nama,
                                        }))}
                                        value={data.status_mahasiswa_id}
                                        error={_errors.status_mahasiswa_id}
                                        onChange={(value) => setData('status_mahasiswa_id', value)}
                                    />
                                </div>
                                <div className="grid grid-cols-1 mb-5 gap-4 sm:grid-cols-2">

                                    <FilterSelectInput
                                        label="Tahun Akademik"
                                        placeholder="Pilih tahun akademik"
                                        options={setup_tahun_akademik.map((tahun) => ({
                                            value: tahun.id.toString(),
                                            label: tahun.nama_tahun_akademik,
                                        }))}
                                        value={data.tahun_akademik_id}
                                        error={_errors.tahun_akademik_id}

                                        onChange={(value) => setData('tahun_akademik_id', value)}
                                    />
                                </div>
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                                    <SingleDateField
                                        name="sk_tanggal"
                                        label="Tanggal Keluar / Lulus"
                                        value={data.sk_tanggal}
                                        setValue={(value) => setData('sk_tanggal', value)}
                                        error={_errors.sk_tanggal}
                                    />


                                    <Field
                                        label="No. SK Keluar"
                                        name="sk"
                                        type="text"
                                        placeholder="Masukan no. SK keluar"
                                        value={data.sk}
                                        error={_errors.sk}

                                        setValue={(value) => setData('sk', value)}
                                    />



                                    <Field
                                        label="Perihal"
                                        name="perihal"
                                        type="text"
                                        placeholder="Masukan perihal"
                                        value={data.perihal}
                                        error={_errors.perihal}

                                        setValue={(value) => setData('perihal', value)}
                                    />
                                    <Field
                                        label="No. Ijazah Nasional"
                                        name="no_ijazah"
                                        type="text"
                                        placeholder="Masukkan no. Ijazah Nasional"
                                        value={data.no_ijazah}
                                        error={_errors.no_ijazah}

                                        setValue={(value) => setData('no_ijazah', value)}
                                    />
                                    <Field
                                        label="Pejabat"
                                        name="pejabat"
                                        type="text"
                                        placeholder="Masukan pejabat"
                                        value={data.pejabat}
                                        error={_errors.pejabat}

                                        setValue={(value) => setData('pejabat', value)}
                                    />
                                    <Field
                                        label="Jabatan"
                                        name="jabatan"
                                        type="text"
                                        placeholder="Masukan jabatan"
                                        value={data.jabatan}
                                        error={_errors.jabatan}

                                        setValue={(value) => setData('jabatan', value)}
                                    />

                                    <div className="sm:col-span-2">
                                        <Label>Keterangan</Label>
                                        <Textarea
                                            placeholder="Masukkan keterangan..."
                                            value={data.keterangan}
                                            onChange={(e) => setData('keterangan', e.target.value)}
                                        />
                                    </div>
                                </div>
                            </Section>
                            <div className='flex  space-x-2 mt-5'>
                                <Button asChild variant='outline'>
                                    <Link href={route('baa.status-keluar.index')}>
                                        <ArrowLeft className="size-4"/> <span className="hidden sm:inline-flex">Kembali</span>
                                    </Link>
                                </Button>
                                <Button variant="primary" disabled={processing} type="submit">
                                    {processing && <LoaderIcon size={16} />}
                                    Simpan
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </form>
            </div>
        </>
    );
};

export default Create;

Create.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
