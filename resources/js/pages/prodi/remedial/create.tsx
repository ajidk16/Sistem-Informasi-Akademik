import React, { Fragment } from 'react';
import { Head, Link, useForm,router, usePage } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import AppLayout from "@/layouts/app-layout";
import { Header } from '@/components/header';
import { ArrowLeft } from 'lucide-react';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { Kampus } from '@/types/master-data/kampus';
import {  Prodi } from '@/types/master-data/prodi';
import {  Program } from '@/types/master-data/program';
import { Kurikulum } from '@/types/master-data/matakuliah/kurikulum';
import { Matakuliah } from '@/types/master-data/matakuliah/matakuliah';
import { Hari } from '@/types/master-data/referensi/hari';

import { Kelas } from '@/types/baa/kelas';
import { ComboboxField } from '@/components/shared/combobox-field';
import { SingleDateField } from '@/components/shared/single-date-field';
import {User} from '@/types';
import { Field } from '@/components/shared/field';
import { Ruang } from '@/types/master-data/ruang';
import { Combobox } from '@/components/ui/combobox'
import DatePicker from '@/components/ui/date-picker';
import { toast } from 'sonner';

type Errors = Record<string, string>;
type FormData = {
    tahun_akademik_id: string;
    kampus_id: string;
    prodi_id: string;
    program_id: string;
    kurikulum_id: string;
    mk_id: string;
    kelas_id: string;
    kode_matakuliah: string;
    nama_matakuliah: string;
    sks: string;
    kode_dosen: string;
    dosen_id: string;
    nama_dosen: string;
    tanggal_mulai: string;
    tanggal_selesai: string;
    hari_id: string;
    jam_mulai: string;
    jam_selesai: string;
    ruangan: string;
    rencana_kehadiran: string;
    kehadiran_max: string;
    ada_biaya: boolean;
    biaya: string;
    nama_biaya: string;
    status: boolean;
    items:
        {
            tanggal: string;
            jam_mulai: string;
            jam_selesai: string;
            ruang_id: Ruang[];
            keterangan: string;
        }[]
}

type IndexProps =  {
    tahun_akademik: TahunAkademik[];
    kampus: Kampus[];
    prodi: Prodi[];
    program: Program[];
    kurikulum: Kurikulum[];
    matakuliah:Matakuliah[];
    hari: Hari[];
    kelas: Kelas[];
    dosen: User[];
    ruang: Ruang[];
}

export default function Create () {
    const { tahun_akademik,matakuliah,ruang, kampus, prodi, program, kurikulum, hari, kelas,dosen } = usePage<IndexProps>().props;
    const { data, setData, post,reset, processing, errors } = useForm<FormData>({
        tahun_akademik_id: '',
        kampus_id: '',
        prodi_id: '',
        dosen_id: '',
        program_id: '',
        kurikulum_id: '',
        kelas_id: '',
        mk_id: '',
        kode_matakuliah: '',
        nama_matakuliah: '',
        sks: '',
        kode_dosen: '',
        nama_dosen: '',
        tanggal_mulai: '',
        tanggal_selesai: '',
        hari_id: '',
        jam_mulai: '',
        jam_selesai: '',
        ruangan: '',
        rencana_kehadiran: '0',
        kehadiran_max: '0',
        ada_biaya: false,
        biaya: '',
        nama_biaya: '',
        status: true,
        items: [
            { tanggal: '', jam_mulai: '', jam_selesai: '', ruang_id: [], keterangan:''}
        ],
    });

   const setItemsData = (index: number, value: string, fieldName: string) => {
        const updatedItems = [...data.items];
        updatedItems[index] = {
            ...updatedItems[index],
            [fieldName]: typeof value === 'object' ? value.target.value : value,
        };
        setData('items', updatedItems);
    };

     const addMoreColumn = () => {
        const items = [...data.items, { tanggal: '', jam_mulai: '',jam_selesai: '', ruang_id: [], keterangan:''}];

        setData('items', items);
    }

    // const removeColumn = (key : number) => {
    //     let items = [...data.items];

    //     items.splice(key, 1);

    //     setData('items', items);
    // }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const options = {
            onSuccess: () => {
                toast.success('Data berhasil disimpan');
                reset();
                router.get(route('prodi.remedial.index'), {}, { preserveState: true });
            },

            onError: (errors: Errors) => {
                toast.error('Terjadi kesalahan saat menyimpan kegiatan', {
                    description: errors[Object.keys(errors)[0]],
                });
            },
            preserveScroll: true,
        };
        post(route('prodi.remedial.store'), options);
    };



    const handleCheckboxChange = (field: keyof FormData, checked: boolean) => {
        setData(field, checked);
    };

    return (
        <div className="bg-background">
            <Head title="Tambah Jadwal Remedial" />

            <div className="w-full">
                 <Header
                    title="Tambah Jadwal Remedial"
                    subtitle={`Menambahkan jadwal remedial baru untuk program studi `}
                >
                    <Button asChild variant='outline'>
                        <Link href={route('prodi.remedial.index')}>
                            <ArrowLeft className="size-4"/> <span className="hidden sm:inline-flex">Kembali</span>
                        </Link>
                    </Button>
                </Header>
                <div className="p-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Form Tambah Jadwal Remedial</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Row 1: Program Studi dan Program */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                         <ComboboxField
                                            label="tahun akademik"
                                            name="tahun_akademik_id"
                                            placeholder="Pilih tahun akademik"
                                            value={data.tahun_akademik_id}
                                            onChange={(value) => setData('tahun_akademik_id', value)}
                                            options={tahun_akademik.map((ta) => ({
                                                value: ta.id.toString(),
                                                label: ta.tahun,
                                            }))}
                                            error={errors.tahun_akademik_id}
                                            // disabled={true}
                                        />

                                        <ComboboxField
                                            label="Kampus"
                                            name="kampus_id"
                                            placeholder="Pilih kampus"
                                            value={data.kampus_id}
                                            onChange={(value) => setData('kampus_id', value)}
                                            options={kampus.map((k) => ({
                                                value: k.id.toString(),
                                                label: k.nama,
                                            }))}
                                            error={errors.kampus_id}
                                            // disabled={true}
                                        />
                                         <ComboboxField
                                            label="Kurikulum"
                                            name="kurikulum_id"
                                            placeholder="Pilih kurikulum"
                                            value={data.kurikulum_id}
                                            onChange={(value) => setData('kurikulum_id', value)}
                                            options={kurikulum.map((k) => ({
                                                value: k.id.toString(),
                                                label: k.nama,
                                            }))}
                                            error={errors.kurikulum_id}
                                            // disabled={true}
                                        />
                                </div>

                                {/* Row 2: Kampus dan Tahun Akademik */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="space-y-2">
                                        <ComboboxField
                                            label="Hari"
                                            name="hari_id"
                                            placeholder="Pilih hari"
                                            value={data.hari_id}
                                            onChange={(value) => setData('hari_id', value)}
                                            options={hari.map((h) => ({
                                                value: h.id.toString(),
                                                label: h.nama,
                                            }))}
                                            error={errors.hari_id}
                                            // disabled={true}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <ComboboxField
                                            label="Prodi"
                                            name="prodi_id"
                                            placeholder="Pilih prodi"
                                            value={data.prodi_id}
                                            onChange={(value) => setData('prodi_id', value)}
                                            options={prodi.map((p) => ({
                                                value: p.id.toString(),
                                                label: p.nama_prodi,
                                            }))}
                                            error={errors.prodi_id}
                                            // disabled={true}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <ComboboxField
                                            label="Program"
                                            name="program_id"
                                            placeholder="Pilih program"
                                            value={data.program_id}
                                            onChange={(value) => setData('program_id', value)}
                                            options={program.map((p) => ({
                                                value: p.id.toString(),
                                                label: p.nama,
                                            }))}
                                            error={errors.program_id}
                                            // disabled={true}
                                        />
                                    </div>
                                </div>

                                {/* Row 3: Tanggal Mulai dan Selesai */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                         <SingleDateField
                                            name="tanggal_mulai"
                                            label="Tangal Mulai Remedial"
                                            value={data.tanggal_mulai}
                                            setValue={(value) => setData('tanggal_mulai', value)}
                                            error={errors.tanggal_mulai}
                                        />


                                         <SingleDateField
                                            name="tanggal_selesai"
                                            label="Tangal Selesai Remedial"
                                            value={data.tanggal_selesai}
                                            setValue={(value) => setData('tanggal_selesai', value)}
                                            error={errors.tanggal_selesai}
                                        />
                                </div>

                                {/* Row 4: Mata Kuliah */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <ComboboxField
                                            label="Matakuliah"
                                            name="mk_id"
                                            placeholder="Pilih Matakuliah"
                                            value={data.mk_id}
                                            onChange={(value) => setData('mk_id', value)}
                                            options={matakuliah.map((p) => ({

                                                value: p.id.toString(),
                                                label: p.master_mk?.kode + " "+ p.master_mk?.nama,
                                            }))}
                                            error={errors.mk_id}
                                            // disabled={true}
                                        />

                                    <div className="space-y-2">
                                        <Label htmlFor="sks">SKS *</Label>
                                        <Input
                                            id="sks"
                                            type="number"
                                            min="1"
                                            max="10"
                                            value={data.sks}
                                            onChange={(e) => setData('sks', e.target.value)}
                                            placeholder="SKS"
                                        />
                                        {errors.sks && (
                                            <p className="text-sm text-red-600">{errors.sks}</p>
                                        )}
                                    </div>
                                </div>

                                {/* Row 5: Dosen Pengampu */}
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                                    <ComboboxField
                                            label="Dosen"
                                            name="dosen_id"
                                            placeholder="Pilih Dosen"
                                            value={data.dosen_id}
                                            onChange={(value) => setData('dosen_id', value)}
                                            options={dosen.map((p) => ({
                                                value: p.id.toString(),
                                                label: p.name,
                                            }))}
                                            error={errors.dosen_id}
                                            // disabled={true}
                                        />
                                         <ComboboxField
                                            label="Kelas"
                                            name="kelas_id"
                                            placeholder="Pilih kelas"
                                            value={data.kelas_id}
                                            onChange={(value) => setData('kelas_id', value)}
                                            options={kelas.map((k) => ({
                                                value: k.id.toString(),
                                                label: k.nama,
                                            }))}
                                            error={errors.kelas_id}
                                            // disabled={true}
                                        />
                                        <div className="space-y-2">
                                            <Label htmlFor="rencana_kehadiran">Rencana Kehadiran Dosen *</Label>
                                            <Input
                                                id="rencana_kehadiran"
                                                type="number"
                                                min="0"
                                                value={data.rencana_kehadiran}
                                                onChange={(e) => setData('rencana_kehadiran', e.target.value)}
                                                placeholder="0"
                                            />
                                            {errors.rencana_kehadiran && (
                                                <p className="text-sm text-red-600">{errors.rencana_kehadiran}</p>
                                            )}
                                        </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="kehadiran_max">Maksimum Absen *</Label>
                                        <Input
                                            id="kehadiran_max"
                                            type="number"
                                            min="0"
                                            value={data.kehadiran_max}
                                            onChange={(e) => setData('kehadiran_max', e.target.value)}
                                            placeholder="0"
                                        />
                                        {errors.kehadiran_max && (
                                            <p className="text-sm text-red-600">{errors.kehadiran_max}</p>
                                        )}
                                    </div>
                                </div>





                                {/* Row 8: Biaya */}
                                <div className="space-y-4">
                                    <div className="flex items-center space-x-2">
                                        <Checkbox
                                            id="ada_biaya"
                                            checked={data.ada_biaya}
                                            onCheckedChange={(checked) => handleCheckboxChange('ada_biaya', checked as boolean)}
                                        />
                                        <Label htmlFor="ada_biaya">Ada Biaya Khusus?</Label>
                                    </div>

                                    {data.ada_biaya && (
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                               <Field
                                                    name="biaya"
                                                    label="Biaya"
                                                    maxLength={10}
                                                    placeholder="Biaya"
                                                    value={data.biaya}
                                                    setValue={value => setData('biaya', value)}
                                                    error={errors.biaya}
                                                />
                                            </div>

                                            <div className="space-y-2">
                                                <Label htmlFor="nama_biaya">Nama Biaya</Label>
                                                <Input
                                                    id="nama_biaya"
                                                    type="text"
                                                    value={data.nama_biaya}
                                                    onChange={(e) => setData('nama_biaya', e.target.value)}
                                                    placeholder="Masukkan nama biaya"
                                                />
                                                {errors.nama_biaya && (
                                                    <p className="text-sm text-red-600">{errors.nama_biaya}</p>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Row 9: Jadwal Kehadiran */}
                                <div className="grid grid-cols-5 gap-6">
                                    {data.items.map((item, i) => (
                                        <Fragment key={i}>
                                            <div>
                                                <Label>Tanggal Kehadiran</Label>
                                                <DatePicker
                                                        date={item.tanggal}
                                                        setDate={(date) => setItemsData(i, date, 'tanggal')}
                                                        label="Tanggal Mulai"
                                                    />
                                            </div>
                                            <div>
                                                <Label>Jam Mulai </Label>
                                               <Input
                                                    type="time"
                                                    className="w-full"
                                                    name="jam_mulai"
                                                    value={item.jam_mulai}
                                                    onChange={(e) => setItemsData(i, e.target.value, 'jam_mulai')}
                                                />



                                            </div>
                                            <div>
                                                <Label>Jam Selesai </Label>
                                                 <Input
                                                    type="time"
                                                    className="w-full"
                                                    name="jam_selesai"
                                                    value={data.jam_selesai}
                                                    onChange={(e) => setData('jam_selesai', e.target.value)}
                                                />
                                            </div>
                                            <div className='flex flex-col gap-2'>
                                            <Label>Ruang</Label>
                                            <Combobox
                                                options={ruang.map((k) => ({
                                                id: k.id.toString(),
                                                name: k.nama,
                                                }))}
                                                placeholder={"Pilih Ruang"}
                                                value={item.ruang_id.toString()}
                                                setValue={(val) => setItemsData(i, val, 'ruang_id')}
                                            />
                                            {/* Error handling */}
                                            </div>
                                            <div className="space-y-2">
                                            <Label htmlFor={`items.${i}.keterangan`}>Keterangan</Label>
                                            <Textarea
                                                id={`items.${i}.keterangan`}
                                                value={item.keterangan}
                                                onChange={(e) => setItemsData(i, e, 'keterangan')}
                                                placeholder="Masukkan keterangan tambahan"
                                                rows={3}
                                            />
                                            {/* Error handling */}
                                            </div>
                                        </Fragment>
                                        ))}


                                </div>

                                {/* Row 10: Keterangan */}


                                {/* Row 11: Status */}
                                <div className="flex items-center space-x-2">
                                    <Button
                                        type="button"
                                        className="bg-green-600 hover:bg-green-700"
                                        onClick={() => addMoreColumn()}
                                    >
                                        Tambah Tanggal
                                    </Button>
                                </div>

                                {/* Submit Buttons */}
                                <div className="flex gap-4  pt-6">
                                    <Button asChild variant='outline'>
                                        <Link href={route('prodi.remedial.index')}>
                                            <ArrowLeft className="size-4"/> <span className="hidden sm:inline-flex">Kembali</span>
                                        </Link>
                                    </Button>

                                    <Button
                                        type="submit"
                                        disabled={processing}
                                    >
                                        {processing ? 'Menyimpan...' : 'Simpan'}
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

Create.layout = (page: React.ReactNode) => <AppLayout children={page} />;
