import { Field } from '@/components/shared/field';
import { SingleDateField } from '@/components/shared/single-date-field';
import { ToggleField } from '@/components/shared/toggle-field';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { ArrowLeft } from 'lucide-react';
import React from 'react';
import WisudaTabs from '../tabs';
import { Head, useForm, router } from '@inertiajs/react';

const Create = () => {
    const { data, setData, post, processing, errors } = useForm({
        tahun_akademik_id: '',
        sk_wisudawan: '',
        nama: '',
        keterangan: '',
        tanggal_mulai: '',
        tanggal_selesai: '',
        tanggal_wisuda: '',
        tanggal_mulai_koreksi: '',
        tanggal_selesai_koreksi: '',
        tanggal_mulai_serah: '',
        tanggal_selesai_serah: '',
        tanggal_terbit: '',
        jumlah: 0,
        no_universitas: '',
        no_fakultas: '',
        no_prodi: '',
        tahun_s1: '',
        tahun_d3: '',
        file: null as File | null,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        post(route('baa.wisuda.setup-wisuda.store'));
    };

    return (
        <div>
            <Head title="Tambah Setup Wisuda" />
            <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-2xl font-bold">Tambah Setup Wisuda</h2>
                    <p className="text-sm text-muted-foreground">Tambah pengaturan Setup Wisuda.</p>
                </div>
                <Button variant="outline" onClick={() => window.history.back()}>
                    <ArrowLeft className="mr-2 h-4 w-4" /> Kembali
                </Button>
            </div>
            <div className='mx-6'>
                <WisudaTabs />
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
                <Card className="m-6">

                    <CardContent>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                             <Field label="Tahun Akademik" name="tahun_akademik_id" type="text" placeholder="Masukkan No SK" value={data.tahun_akademik_id} setValue={(v) => setData('tahun_akademik_id', v)} error={errors.tahun_akademik_id} />
                            <Field label="No SK" name="sk_wisudawan" type="text" placeholder="Masukkan No SK" value={data.sk_wisudawan} setValue={(v) => setData('sk_wisudawan', v)} error={errors.sk_wisudawan} />
                            <Field label="Nama" name="nama" type="text" placeholder="Masukkan nama" value={data.nama} setValue={(v) => setData('nama', v)} error={errors.nama} />
                            <Field label="Keterangan" name="keterangan" type="text" placeholder="Masukkan keterangan" value={data.keterangan} setValue={(v) => setData('keterangan', v)} error={errors.keterangan} />

                            <SingleDateField label="Mulai Pendaftaran" name="tanggal_mulai" value={data.tanggal_mulai} setValue={value => setData('tanggal_mulai', value)} />
                            <SingleDateField label="Akhir Pendaftaran" name="tanggal_selesai" value={data.tanggal_selesai} setValue={value => setData('tanggal_selesai', value)} />
                            <SingleDateField label="Tanggal Wisuda" name="tanggal_wisuda" value={data.tanggal_wisuda} setValue={value => setData('tanggal_wisuda', value)} />
                            <SingleDateField label="Tanggal Terbit" name="tanggal_terbit" value={data.tanggal_terbit} setValue={value => setData('tanggal_terbit', value)} />

                            <Field label="Jumlah" name="jumlah" type="number" placeholder="Jumlah peserta" value={String(data.jumlah)} setValue={(v) => setData('jumlah', Number(v))} error={errors.jumlah} />
                            <Field label="Tahun S1" name="tahun_s1" type="text" placeholder="Tahun S1" value={data.tahun_s1} setValue={(v) => setData('tahun_s1', v)} />
                            <Field label="Tahun D3" name="tahun_d3" type="text" placeholder="Tahun D3" value={data.tahun_d3} setValue={(v) => setData('tahun_d3', v)} />

                            <div className="col-span-1 sm:col-span-2">
                                <label className="block text-sm font-medium mb-1">File (pdf/doc)</label>
                                <input type="file" onChange={(e) => setData('file', e.target.files ? e.target.files[0] : null)} />
                                {errors.file && <div className="text-sm text-red-600">{errors.file}</div>}
                            </div>
                        </div>

                        <div className="mt-5 flex space-x-2">
                            <Button variant="outline" onClick={() => window.history.back()}>Batal</Button>
                            <Button type="submit" disabled={processing}>Simpan</Button>
                        </div>
                    </CardContent>
                </Card>
            </form>
        </div>
    );
};

export default Create;

Create.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
