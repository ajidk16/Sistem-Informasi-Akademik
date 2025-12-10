// GelombangCreate.tsx
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';
import React from 'react';

import { ComboboxField } from '@/components/shared/combobox-field';
import { DateRangeField } from '@/components/shared/date-range-field';
import { Field } from '@/components/shared/field';
import { FilterSelectInput } from '@/components/shared/filter-select-input';
import { ToggleField } from '@/components/shared/toggle-field';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { User } from '@/types';
import { Kelas } from '@/types/baa/kelas';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { Fakultas } from '@/types/master-data/fakultas';
import { Kampus } from '@/types/master-data/kampus';
import { Kurikulum } from '@/types/master-data/matakuliah/kurikulum';
import { Matakuliah } from '@/types/master-data/matakuliah/matakuliah';
import { Prodi } from '@/types/master-data/prodi';
import { Program } from '@/types/master-data/program';
import { Hari } from '@/types/master-data/referensi/hari';
import { LingkupKelas } from '@/types/master-data/referensi/lingkup-kelas';
import { ModeKuliah } from '@/types/master-data/referensi/mode-kuliah';
import { Ruang } from '@/types/master-data/ruang';
import { InputJadwalKuliah, JadwalKuliah } from '@/types/prodi/jadwal-kuliah';
import { toast } from 'sonner';

type Errors = Record<string, string>;

type pageProps = {
    tahun_id: TahunAkademik[];
    prodi: Prodi[];
    program: Program[];
    kampus: Kampus[];
    kelas: Kelas[];
    matkul: Matakuliah[];
    kurikulum: Kurikulum[];
    dosen: User[];
    lingkup_kelas: LingkupKelas[];
    mode_kuliah: ModeKuliah[];
    hari: Hari[];
    ruang: Ruang[];
    jadwalKuliah: JadwalKuliah;
    fakultas: Fakultas[];
};

const formatDateRange = (startDate: string, endDate: string) => {
    return {
        from: startDate ?? '',
        to: endDate ?? '',
    };
};

const Edit = () => {
    const { jadwalKuliah, tahun_id, kurikulum, prodi, program, fakultas, kampus, kelas, matkul, dosen, lingkup_kelas, mode_kuliah, hari, ruang } =
        usePage<pageProps>().props;

    console.log('mata kuliah', matkul);

    const {
        data,
        setData,
        put,
        reset,
        processing,
        errors: _errors,
    } = useForm<InputJadwalKuliah>({
        fakultas_id: jadwalKuliah?.fakultas_id?.toString() ?? '',
        tahun_akademik_id: jadwalKuliah?.tahun_akademik_id?.toString() ?? '',
        kurikulum_id: jadwalKuliah?.kurikulum_id?.toString() ?? '',
        prodi_id: jadwalKuliah?.prodi_id?.toString() ?? '',
        program_id: jadwalKuliah?.program_id?.toString() ?? '',
        kampus_id: jadwalKuliah?.kampus_id?.toString() ?? '',
        kelas_id: jadwalKuliah?.kelas_id?.toString() ?? '',
        lingkup_kelas_id: jadwalKuliah?.lingkup_kelas_id?.toString() ?? '',
        mode_kuliah_id: jadwalKuliah?.mode_kuliah_id?.toString() ?? '',
        matakuliah_id: jadwalKuliah?.matakuliah_id?.toString() ?? '',
        jenis_jadwal_id: jadwalKuliah?.jenis_jadwal_id?.toString() ?? '',
        ruang_id: jadwalKuliah?.ruang_id?.toString() ?? '',
        dosen_id: jadwalKuliah?.dosen_id?.toString() ?? '',
        hari_id: jadwalKuliah?.hari_id?.toString() ?? '',
        kapasitas: jadwalKuliah?.kapasitas ?? 0,
        mk_kode: jadwalKuliah?.mk_kode ?? '',
        nama: jadwalKuliah?.nama ?? '',
        jam_mulai: jadwalKuliah?.jam_mulai.slice(0, 5) ?? '',
        jam_selesai: jadwalKuliah?.jam_selesai.slice(0, 5) ?? '',
        tanggal: formatDateRange(jadwalKuliah?.tanggal_mulai, jadwalKuliah?.tanggal_selesai) ?? { from: '', to: '' },
        tanggal_uts: formatDateRange(jadwalKuliah?.tanggal_uts_mulai, jadwalKuliah?.tanggal_uts_selesai) ?? { from: '', to: '' },
        tanggal_uas: formatDateRange(jadwalKuliah?.tanggal_uas_mulai, jadwalKuliah?.tanggal_uas_selesai) ?? { from: '', to: '' },
        sks: jadwalKuliah?.sks ?? 0,
        rencana_kehadiran: jadwalKuliah?.rencana_kehadiran ?? 0,
        kehadiran: jadwalKuliah?.kehadiran ?? 0,
        kehadiran_min: jadwalKuliah?.kehadiran_min ?? 0,
        kehadiran_max: jadwalKuliah?.kehadiran_max ?? 0,
        jumlah_mahasiswa: jadwalKuliah?.jumlah_mahasiswa ?? 0,
        biaya_khusus: jadwalKuliah?.biaya_khusus ?? false,
        biaya: jadwalKuliah?.biaya ?? 0,
        nama_biaya: jadwalKuliah?.nama_biaya ?? '',
        final_dosen: jadwalKuliah?.final_dosen ?? false,
        ada_response: jadwalKuliah?.ada_response ?? false,
        tampilkan_jadwal: jadwalKuliah?.tampilkan_jadwal ?? false,
        final: jadwalKuliah?.final ?? false,
        remedial_her: jadwalKuliah?.remedial_her ?? false,
        nonaktif_jadwal: jadwalKuliah?.nonaktif_jadwal ?? false,
        status: jadwalKuliah?.status ?? false,
    });
    const errors = _errors as Errors;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const searchParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams();
        const params = Object.fromEntries(searchParams.entries());

        const options = {
            onSuccess: () => {
                toast.success('Data berhasil disimpan');
                reset();
                router.get(route('dosen.jadwal-mengajar.index'), params);
            },

            onError: (errors: Errors) => {
                toast.error('Terjadi kesalahan saat menyimpan kegiatan', {
                    description: errors[Object.keys(errors)[0]],
                });
            },
            preserveScroll: true,
        };

        put(route('dosen.jadwal-mengajar.update', { id: jadwalKuliah?.uuid }), options);
    };

    return (
        <AppLayout>
            <Head title="Edit Jadwal Kuliah" />
            <div className="min-h-screen space-y-6 bg-background p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-2xl font-bold">Edit Jadwal Kuliah</h2>
                        <p className="text-sm text-muted-foreground">Edit pengaturan jadwal kuliah.</p>
                    </div>
                    <Button variant="outline" onClick={() => history.back()} className="flex items-center">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Kembali
                    </Button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Informasi Dasar</CardTitle>
                            <CardDescription>Semua field bertanda * wajib diisi.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid gap-6 md:grid-cols-2">
                                <FilterSelectInput
                                    label="tahun akademik"
                                    name="tahun_akademik_id"
                                    placeholder="Pilih tahun akademik"
                                    value={data.tahun_akademik_id}
                                    onChange={(value) => setData('tahun_akademik_id', value)}
                                    options={tahun_id.map((ta) => ({
                                        value: ta.id?.toString(),
                                        label: ta.nama_tahun_akademik,
                                    }))}
                                    error={errors.tahun_akademik_id}
                                    // disabled={true}
                                />
                                <FilterSelectInput
                                    label="kurikulum"
                                    name="kurikulum_id"
                                    placeholder="Pilih kurikulum"
                                    value={data.kurikulum_id}
                                    onChange={(value) => setData('kurikulum_id', value)}
                                    options={kurikulum.map((kur) => ({
                                        value: kur.id?.toString(),
                                        label: kur.nama,
                                    }))}
                                    error={errors.kurikulum_id}
                                    // disabled={true}
                                />
                                <FilterSelectInput
                                    label="program"
                                    name="program_id"
                                    placeholder="Pilih program"
                                    value={data.program_id}
                                    onChange={(value) => setData('program_id', value)}
                                    options={program.map((prog) => ({
                                        value: prog.id?.toString(),
                                        label: prog.nama,
                                    }))}
                                    error={errors.program_id}
                                    // disabled={true}
                                />
                                <FilterSelectInput
                                    label="Program Studi"
                                    name="prodi_id"
                                    placeholder="Pilih program studi"
                                    value={data.prodi_id}
                                    onChange={(value) => setData('prodi_id', value)}
                                    options={prodi.map((prodi) => ({
                                        value: prodi.id?.toString(),
                                        label: prodi.nama_prodi,
                                    }))}
                                    error={errors.prodi_id}
                                    // disabled={true}
                                />
                                <FilterSelectInput
                                    label="Kampus"
                                    name="kampus_id"
                                    placeholder="Pilih kampus"
                                    value={data.kampus_id}
                                    onChange={(value) => setData('kampus_id', value)}
                                    options={kampus.map((kampus) => ({
                                        value: kampus.id?.toString(),
                                        label: kampus.nama,
                                    }))}
                                    error={errors.kampus_id}
                                    // disabled={true}
                                />
                                <FilterSelectInput
                                    label="hari"
                                    name="hari_id"
                                    placeholder="Pilih hari"
                                    value={data.hari_id}
                                    onChange={(value) => setData('hari_id', value)}
                                    options={hari.map((hari) => ({
                                        value: hari.id?.toString(),
                                        label: hari.nama,
                                    }))}
                                    error={errors.hari_id}
                                />
                                <ComboboxField
                                    label="Fakultas"
                                    name="fakultas_id"
                                    placeholder="Pilih fakultas"
                                    value={data.fakultas_id}
                                    onChange={(value) => setData('fakultas_id', value)}
                                    options={fakultas.map((fakultas) => ({
                                        value: fakultas.id.toString(),
                                        label: fakultas.nama_fakultas,
                                    }))}
                                    error={errors.fakultas_id}
                                />
                                <DateRangeField label="Masa Kuliah" name="tanggal" value={data.tanggal} setValue={setData} error={errors.tanggal} />
                                <DateRangeField
                                    label="Tanggal UTS"
                                    name="tanggal_uts"
                                    value={data.tanggal_uts}
                                    setValue={setData}
                                    error={errors.tanggal_uts}
                                />
                                <DateRangeField
                                    label="Tanggal UAS"
                                    name="tanggal_uas"
                                    value={data.tanggal_uas}
                                    setValue={setData}
                                    error={errors.tanggal_uas}
                                />

                                <div className="col-span-1">
                                    <Label>Jam Mulai</Label>
                                    <div className="mt-0.5 grid grid-cols-2 gap-4">
                                        <Input
                                            type="time"
                                            className="w-full"
                                            name="jam_mulai"
                                            value={data.jam_mulai}
                                            onChange={(e) => setData('jam_mulai', e.target.value)}
                                        />
                                        <Input
                                            type="time"
                                            className="w-full"
                                            name="jam_selesai"
                                            value={data.jam_selesai}
                                            onChange={(e) => setData('jam_selesai', e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="col-span-2">
                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                                        <FilterSelectInput
                                            label="Ruang"
                                            name="ruang_id"
                                            placeholder="Pilih ruang"
                                            value={data.ruang_id}
                                            onChange={(value) => setData('ruang_id', value)}
                                            options={ruang.map((ruang) => ({
                                                value: ruang.id?.toString(),
                                                label: ruang.nama,
                                            }))}
                                            error={errors.ruang_id}
                                        />
                                        <Field
                                            label="Kapasitas"
                                            name="kapasitas"
                                            type="number"
                                            placeholder="Masukkan kapasitas"
                                            value={data.kapasitas}
                                            setValue={(value) => setData('kapasitas', typeof value === 'number' ? value : Number(value))}
                                            error={errors.kapasitas}
                                        />
                                        <FilterSelectInput
                                            label="Kelas"
                                            name="kelas_id"
                                            placeholder="Pilih kelas"
                                            value={data.kelas_id}
                                            onChange={(value) => setData('kelas_id', value)}
                                            options={kelas.map((kelas) => ({
                                                value: kelas.id?.toString(),
                                                label: kelas.nama,
                                            }))}
                                            error={errors.kelas_id}
                                        />
                                    </div>
                                </div>
                                <FilterSelectInput
                                    label="Dosen"
                                    name="dosen_id"
                                    placeholder="Pilih dosen"
                                    value={data.dosen_id}
                                    onChange={(value) => setData('dosen_id', value)}
                                    options={dosen.map((dosen) => ({
                                        value: dosen.id?.toString(),
                                        label: dosen.name,
                                    }))}
                                    error={errors.dosen_id}
                                />
                                <FilterSelectInput
                                    label="Mata Kuliah"
                                    name="matakuliah_id"
                                    placeholder="Pilih mata kuliah"
                                    value={data.matakuliah_id}
                                    onChange={(value) => setData('matakuliah_id', value)}
                                    options={matkul.map((matkul) => ({
                                        value: matkul.id?.toString(),
                                        label: matkul.singkatan,
                                    }))}
                                    error={errors.matakuliah_id}
                                />
                                <Field
                                    label="SKS Realisasi"
                                    name="sks"
                                    type="number"
                                    placeholder="Masukkan SKS"
                                    value={data.sks}
                                    setValue={(value) => setData('sks', typeof value === 'number' ? value : Number(value))}
                                    error={errors.sks}
                                />

                                <div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <FilterSelectInput
                                            label="Mode Kuliah"
                                            name="mode_kuliah_id"
                                            placeholder="Pilih mode kuliah"
                                            value={data.mode_kuliah_id}
                                            onChange={(value) => setData('mode_kuliah_id', value)}
                                            options={mode_kuliah.map((mode) => ({
                                                value: mode.id?.toString(),
                                                label: mode.nama,
                                            }))}
                                            error={errors.mode_kuliah_id}
                                        />
                                        <FilterSelectInput
                                            label="Lingkup Kelas"
                                            name="lingkup_kelas_id"
                                            placeholder="Pilih lingkup kelas"
                                            value={data.lingkup_kelas_id}
                                            onChange={(value) => setData('lingkup_kelas_id', value)}
                                            options={lingkup_kelas.map((lingkup) => ({
                                                value: lingkup.id?.toString(),
                                                label: lingkup.nama,
                                            }))}
                                            error={errors.lingkup_kelas_id}
                                        />
                                    </div>
                                </div>
                                <Field
                                    label="jumlah kehadiran"
                                    name="kehadiran"
                                    type="number"
                                    placeholder="Masukkan jumlah kehadiran"
                                    value={data.kehadiran}
                                    setValue={(value) => setData('kehadiran', typeof value === 'number' ? value : Number(value))}
                                    error={errors.kehadiran}
                                />
                                <div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <Field
                                            label="kehadiran min"
                                            name="kehadiran_min"
                                            type="number"
                                            placeholder="Masukkan jumlah kehadiran"
                                            value={data.kehadiran_min}
                                            setValue={(value) => setData('kehadiran_min', typeof value === 'number' ? value : Number(value))}
                                            error={errors.kehadiran_min}
                                        />
                                        <Field
                                            label="kehadiran max"
                                            name="kehadiran_max"
                                            type="number"
                                            placeholder="Masukkan jumlah kehadiran"
                                            value={data.kehadiran_max}
                                            setValue={(value) => setData('kehadiran_max', typeof value === 'number' ? value : Number(value))}
                                            error={errors.kehadiran_max}
                                        />
                                    </div>
                                </div>
                                <Field
                                    label="nama biaya"
                                    name="nama_biaya"
                                    type="text"
                                    placeholder="Masukkan nama biaya"
                                    value={data.nama_biaya}
                                    setValue={(value) => setData('nama_biaya', value)}
                                    error={errors.nama_biaya}
                                />

                                <div className="flex flex-col space-y-2">
                                    <Label htmlFor="biaya_khusus">Ada Biaya</Label>
                                    <div className="flex items-center justify-start gap-x-4">
                                        <Checkbox
                                            id="biaya_khusus"
                                            checked={data.biaya_khusus}
                                            onCheckedChange={(value) => setData('biaya_khusus', value?.toString() === 'true')}
                                        />
                                        {data.biaya_khusus && (
                                            <Input
                                                type="number"
                                                placeholder="Masukkan biaya"
                                                value={data.biaya}
                                                onChange={(e) =>
                                                    setData('biaya', typeof e.target.value === 'number' ? e.target.value : Number(e.target.value))
                                                }
                                            />
                                        )}
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <ToggleField
                                        label="Ada Response Lab"
                                        name="ada_response"
                                        checked={data.ada_response}
                                        onChange={(value) => setData('ada_response', value)}
                                    />
                                    <ToggleField
                                        label="Tampilkan Jadwal"
                                        name="tampilkan_jadwal"
                                        checked={data.tampilkan_jadwal}
                                        onChange={(value) => setData('tampilkan_jadwal', value)}
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <ToggleField
                                        label="Non Aktifkan Jadwal"
                                        name="nonaktif_jadwal"
                                        checked={data.nonaktif_jadwal}
                                        onChange={(value) => setData('nonaktif_jadwal', value)}
                                    />
                                    <ToggleField
                                        label="finalisasi oleh dosen"
                                        name="final"
                                        checked={data.final}
                                        onChange={(value) => setData('final', value)}
                                    />
                                </div>
                                <ToggleField label="Status" name="status" checked={data.status} onChange={(value) => setData('status', value)} />
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-end gap-4">
                        <Button type="button" variant="outline" onClick={() => history.back()} disabled={processing}>
                            <ArrowLeft className="mr-2 h-4 w-4" /> Batal
                        </Button>
                        <Button type="submit" disabled={processing}>
                            <Save className="mr-2 h-4 w-4" /> {processing ? 'Menyimpan...' : 'Simpan'}
                        </Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
};

export default Edit;
