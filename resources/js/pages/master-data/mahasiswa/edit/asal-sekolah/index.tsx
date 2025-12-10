import { AsyncComboboxField } from '@/components/shared/async-combobox-field';
import { ComboboxField } from '@/components/shared/combobox-field';
import { Field } from '@/components/shared/field';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { TahunAkademik } from '@/types/kabaa/tahun-akademik';
import { BiodataAsalSekolah } from '@/types/mahasiswa/biodata';
import { Mahasiswa } from '@/types/mahasiswa/mahasiswa';
import { Errors } from '@/types/prodi/kegiatan-akademik/kegiatan';
import { useForm, usePage } from '@inertiajs/react';
import React from 'react';
import Edit from '..';

type AsalSekolahProps = {
    tahun_id: TahunAkademik[];
    mahasiswa: Mahasiswa;
    biodata_asal_sekolah: BiodataAsalSekolah;
};

const Index = () => {
    // const { id } = usePage<{ id: number }>().props;
    const { biodata_asal_sekolah, mahasiswa, tahun_id } = usePage<AsalSekolahProps>().props;

    const {
        data,
        setData,
        errors: _errors,
        post,
        // processing,
        // reset,
    } = useForm({
        sekolah_id: biodata_asal_sekolah?.sekolah_id.toString() ?? '',
        kode_jurusan: biodata_asal_sekolah?.kode_jurusan ?? '',
        tahun_lulus: biodata_asal_sekolah?.tahun_lulus ?? '',
        nisn: biodata_asal_sekolah?.nisn ?? '',
        nilai_sekolah: biodata_asal_sekolah?.nilai_sekolah.toString() ?? '',
        nps: biodata_asal_sekolah?.nps ?? '',
        nomor_ijazah: biodata_asal_sekolah?.nomor_ijazah ?? '',
    });

    const errors = _errors as Errors;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // post(data);
        post(route('master-data.mahasiswa.asal-sekolah.update', { id: mahasiswa.pmb_id }));
    };

    return (
        <div>
            <Edit />

            <form onSubmit={handleSubmit}>
                <Card className="m-4">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-xl font-semibold text-gray-800">Data Sekolah</CardTitle>
                        <CardDescription className="text-sm text-gray-600">Pastikan data sesuai dengan Ijazah yang ada</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <AsyncComboboxField
                                label="Sekolah"
                                placeholder="Cari sekolah berdasarkan nama..."
                                endpoint={route('master-data.cari.sekolah')}
                                value={data.sekolah_id}
                                onValueChange={(value) => {
                                    setData((prev) => ({
                                        ...prev,
                                        sekolah_id: value,
                                    }));
                                }}
                                searchPlaceholder="Cari sekolah..."
                                emptyMessage="Sekolah tidak ditemukan"
                                error={errors.sekolah_id}
                            />
                            <AsyncComboboxField
                                label="Jurusan"
                                placeholder="Cari jurusan berdasarkan nama..."
                                endpoint={route('master-data.cari.jurusan')}
                                value={data.kode_jurusan}
                                onValueChange={(value) => {
                                    setData((prev) => ({
                                        ...prev,
                                        kode_jurusan: value,
                                    }));
                                }}
                                searchPlaceholder="Cari jurusan..."
                                emptyMessage="Jurusan tidak ditemukan"
                            />
                            <ComboboxField
                                label="Tahun Akademik"
                                placeholder="Cari tahun akademik berdasarkan nama..."
                                value={data.tahun_lulus}
                                onChange={(value) => setData('tahun_lulus', value)}
                                options={tahun_id?.map((tahun) => ({
                                    value: tahun.id?.toString(),
                                    label: tahun.nama_tahun_akademik,
                                }))}
                                searchPlaceholder="Cari tahun akademik..."
                                emptyMessage="Tahun akademik tidak ditemukan"
                            />
                            <Field
                                label="NISN"
                                placeholder='Masukkan NISN, contoh: "1234567890"'
                                value={data.nisn}
                                setValue={(value) => setData('nisn', value)}
                                error={errors.nisn}
                            />
                            <Field
                                label="Nilai Sekolah/NEM"
                                placeholder="Masukkan Nilai Sekolah"
                                value={data.nilai_sekolah}
                                setValue={(value) => setData('nilai_sekolah', value)}
                                error={errors.nilai_sekolah}
                            />
                            <Field
                                label="Nomor Pokok Siswa"
                                placeholder="Masukkan Nomor Pokok Siswa"
                                value={data.nps}
                                setValue={(value) => setData('nps', value)}
                                error={errors.nps}
                            />
                            <Field
                                label="Nomor Ijazah"
                                placeholder="Masukkan Nomor Ijazah"
                                value={data.nomor_ijazah}
                                setValue={(value) => setData('nomor_ijazah', value)}
                                error={errors.nomor_ijazah}
                            />
                        </div>
                    </CardContent>
                </Card>

                <Card className="m-4">
                    <CardContent>
                        <div className="flex justify-start gap-4">
                            <Button type="reset" variant="outline" onClick={() => history.back()}>
                                Kembali
                            </Button>
                            <Button type="submit">Simpan</Button>
                        </div>
                    </CardContent>
                </Card>
            </form>
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
