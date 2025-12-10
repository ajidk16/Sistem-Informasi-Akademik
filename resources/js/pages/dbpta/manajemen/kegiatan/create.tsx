import { Header } from '@/components/header';
import { ComboboxField } from '@/components/shared/combobox-field';
import { DateRangeField } from '@/components/shared/date-range-field';
import { Field } from '@/components/shared/field';
import { Section } from '@/components/shared/section';
import { SingleDateField } from '@/components/shared/single-date-field';
import { ToggleField } from '@/components/shared/toggle-field';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { Errors } from '@/types/prodi/kegiatan-akademik/kegiatan';
import { Head, useForm } from '@inertiajs/react';
import React from 'react';
import DbptaTabs from '..';

const Create = () => {
    const {
        data,
        setData,
        errors: _errors,
    } = useForm({
        tahun_id: '',
        fakultas_id: '',
        nama: '',
        jenis_aktivitas_id: '',
        set_judul: false as boolean,
        pra_proposal: false as boolean,
        proposal: false as boolean,
        bimbingan: false as boolean,
        sidang: false as boolean,
        revisi: false as boolean,
        sk_penelaah: '',
        tanggal_penelaah: '',
        sk_pembimbing: '',
        tanggal_pembimbing: '',
        sk_penguji: '',
        tanggal_penguji: '',
        tanggal_pemberkasan: { from: '', to: '' },
        tanggal_proposal: { from: '', to: '' },
        tanggal_bimbingan: { from: '', to: '' },
        tanggal_sidang: { from: '', to: '' },
        tanggal_revisi: { from: '', to: '' },
        format_proposal: '',
        format_penelaah: '',
        format_bimbingan: '',
        format_sidang: '',
        biaya_proposal: '',
        biaya_bimbingan: '',
        biaya_sidang: '',
        biaya_revisi: '',
        status: false as boolean,
    });
    const errors = _errors as Errors;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        console.log('data submit', data);
    };

    return (
        <>
            <Head title="Tambah Kegiatan" />
            <Header title="Tambah Kegiatan" />
            <div className="m-4">
                <DbptaTabs />
            </div>

            <Card className="mx-4">
                <CardHeader>
                    <CardTitle>Setup Tugas Akhir / Proyek Mandiri</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit}>
                        <Section title="Informasi Kegiatan">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <ComboboxField
                                    label="Tahun"
                                    placeholder="Pilih tahun"
                                    name="tahun_id"
                                    value={data.tahun_id}
                                    onChange={(value) => setData('tahun_id', value)}
                                    options={[]}
                                    error={errors.tahun_id}
                                />
                                <ComboboxField
                                    label="Fakultas"
                                    placeholder="Pilih fakultas"
                                    name="fakultas_id"
                                    value={data.fakultas_id}
                                    onChange={(value) => setData('fakultas_id', value)}
                                    options={[]}
                                    error={errors.fakultas_id}
                                />
                                <Field
                                    label="Nama Kegiatan"
                                    placeholder="Masukkan nama kegiatan"
                                    name="nama"
                                    value={data.nama}
                                    setValue={(value) => setData('nama', value)}
                                    error={errors.nama}
                                />
                                <ComboboxField
                                    label="Jenis Aktivitas"
                                    placeholder="Pilih jenis aktivitas"
                                    name="jenis_aktivitas_id"
                                    value={data.jenis_aktivitas_id}
                                    onChange={(value) => setData('jenis_aktivitas_id', value)}
                                    options={[]}
                                    error={errors.jenis_aktivitas_id}
                                />
                                <div className="grid grid-cols-3 gap-4">
                                    <ToggleField
                                        label="Set Judul"
                                        name="set_judul"
                                        checked={data.set_judul}
                                        onChange={(value) => setData('set_judul', value)}
                                    />
                                    <ToggleField
                                        label="Pra Proposal"
                                        name="pra_proposal"
                                        checked={data.pra_proposal}
                                        onChange={(value) => setData('pra_proposal', value)}
                                    />
                                    <ToggleField
                                        label="Proposal"
                                        name="proposal"
                                        checked={data.proposal}
                                        onChange={(value) => setData('proposal', value)}
                                    />
                                </div>
                                <div className="mb-5 grid grid-cols-3 gap-4">
                                    <ToggleField
                                        label="Bimbingan"
                                        name="bimbingan"
                                        checked={data.bimbingan}
                                        onChange={(value) => setData('bimbingan', value)}
                                        error={errors.bimbingan}
                                    />
                                    <ToggleField
                                        label="Sidang"
                                        name="sidang"
                                        checked={data.sidang}
                                        onChange={(value) => setData('sidang', value)}
                                        error={errors.sidang}
                                    />
                                    <ToggleField
                                        label="Revisi"
                                        name="revisi"
                                        checked={data.revisi}
                                        onChange={(value) => setData('revisi', value)}
                                        error={errors.revisi}
                                    />
                                </div>
                            </div>
                        </Section>
                        <Section title="Surat Keputusan">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                                <Field
                                    label="SK Penelaah"
                                    placeholder="Masukkan SK Penelaah"
                                    name="sk_penelaah"
                                    value={data.sk_penelaah}
                                    setValue={(value) => setData('sk_penelaah', value)}
                                    error={errors.sk_penelaah}
                                />
                                <SingleDateField
                                    label="Tanggal SK Penelaah"
                                    name="tanggal_sk_penelaah"
                                    value={data.tanggal_penelaah}
                                    setValue={(value) => setData('tanggal_penelaah', value)}
                                    error={errors.tanggal_penelaah}
                                />
                                <Field
                                    label="SK Pembimbing"
                                    placeholder="Masukkan SK Pembimbing"
                                    name="sk_pembimbing"
                                    value={data.sk_pembimbing}
                                    setValue={(value) => setData('sk_pembimbing', value)}
                                    error={errors.sk_pembimbing}
                                />
                                <SingleDateField
                                    label="Tanggal SK Pembimbing"
                                    name="tanggal_pembimbing"
                                    value={data.tanggal_pembimbing}
                                    setValue={(value) => setData('tanggal_pembimbing', value)}
                                    error={errors.tanggal_pembimbing}
                                />
                                <Field
                                    label="SK Penguji"
                                    placeholder="Masukkan SK Penguji"
                                    name="sk_penguji"
                                    value={data.sk_penguji}
                                    setValue={(value) => setData('sk_penguji', value)}
                                    error={errors.sk_penguji}
                                />
                                <SingleDateField
                                    label="Tanggal SK Penguji"
                                    name="tanggal_penguji"
                                    value={data.tanggal_penguji}
                                    setValue={(value) => setData('tanggal_penguji', value)}
                                    error={errors.tanggal_penguji}
                                />
                                <div className="col-span-2">
                                    <DateRangeField
                                        name="tanggal_pemberkasan"
                                        label="Pemberkasan Mulai s/d Selesai"
                                        value={data.tanggal_pemberkasan}
                                        setValue={setData}
                                        error={errors.tanggal_pemberkasan}
                                    />
                                </div>
                            </div>
                            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                                <DateRangeField
                                    label="Proposal Mulai s/d Selesai"
                                    name="tanggal_proposal"
                                    value={data.tanggal_proposal}
                                    setValue={setData}
                                    error={errors.tanggal_proposal}
                                />
                                <DateRangeField
                                    label="Bimbingan Mulai s/d Selesai"
                                    name="tanggal_bimbingan"
                                    value={data.tanggal_bimbingan}
                                    setValue={setData}
                                    error={errors.tanggal_bimbingan}
                                />
                                <DateRangeField
                                    label="Sidang Mulai s/d Selesai"
                                    name="tanggal_sidang"
                                    value={data.tanggal_sidang}
                                    setValue={setData}
                                    error={errors.tanggal_sidang}
                                />
                                <DateRangeField
                                    label="Revisi Mulai s/d Selesai"
                                    name="tanggal_revisi"
                                    value={data.tanggal_revisi}
                                    setValue={setData}
                                    error={errors.tanggal_revisi}
                                />
                            </div>
                        </Section>
                        <Section title="Format Surat & Biaya">
                            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                                <ComboboxField
                                    label="Format Surat Ket Proposal"
                                    placeholder="Pilih format proposal"
                                    name="format_proposal"
                                    value={data.format_proposal}
                                    onChange={(value) => setData('format_proposal', value)}
                                    options={[]}
                                    error={errors.format_proposal}
                                />
                                <ComboboxField
                                    label="Format Surat Ket Penelaah"
                                    placeholder="Pilih format penelaah"
                                    name="format_penelaah"
                                    value={data.format_penelaah}
                                    onChange={(value) => setData('format_penelaah', value)}
                                    options={[]}
                                    error={errors.format_penelaah}
                                />
                                <ComboboxField
                                    label="Format Surat Ket Bimbingan"
                                    placeholder="Pilih format bimbingan"
                                    name="format_bimbingan"
                                    value={data.format_bimbingan}
                                    onChange={(value) => setData('format_bimbingan', value)}
                                    options={[]}
                                    error={errors.format_bimbingan}
                                />
                                <ComboboxField
                                    label="Format Surat Ket Sidang"
                                    placeholder="Pilih format sidang"
                                    name="format_sidang"
                                    value={data.format_sidang}
                                    onChange={(value) => setData('format_sidang', value)}
                                    options={[]}
                                    error={errors.format_sidang}
                                />
                                <ComboboxField
                                    label="Syarat Biaya Proposal"
                                    placeholder="Pilih syarat biaya proposal"
                                    name="biaya_proposal"
                                    value={data.biaya_proposal}
                                    onChange={(value) => setData('biaya_proposal', value)}
                                    options={[]}
                                    error={errors.biaya_proposal}
                                />
                                <ComboboxField
                                    label="Syarat Biaya Bimbingan"
                                    placeholder="Pilih syarat biaya bimbingan"
                                    name="biaya_bimbingan"
                                    value={data.biaya_bimbingan}
                                    onChange={(value) => setData('biaya_bimbingan', value)}
                                    options={[]}
                                    error={errors.biaya_bimbingan}
                                />
                                <ComboboxField
                                    label="Syarat Biaya Sidang"
                                    placeholder="Pilih syarat biaya sidang"
                                    name="biaya_sidang"
                                    value={data.biaya_sidang}
                                    onChange={(value) => setData('biaya_sidang', value)}
                                    options={[]}
                                    error={errors.biaya_sidang}
                                />
                                <ComboboxField
                                    label="Syarat Biaya Revisi"
                                    placeholder="Pilih syarat biaya revisi"
                                    name="biaya_revisi"
                                    value={data.biaya_revisi}
                                    onChange={(value) => setData('biaya_revisi', value)}
                                    options={[]}
                                    error={errors.biaya_revisi}
                                />
                                <ToggleField
                                    label="Status"
                                    name="status"
                                    checked={data.status}
                                    onChange={(value) => setData('status', value)}
                                    error={errors.status}
                                />
                            </div>
                        </Section>
                        <div className="mt-4 flex gap-2">
                            <Button onClick={() => history.back()} variant="outline">
                                Kembali
                            </Button>
                            <Button>Simpan</Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </>
    );
};

export default Create;

Create.layout = (page: React.ReactNode) => <AppLayout children={page} />;
