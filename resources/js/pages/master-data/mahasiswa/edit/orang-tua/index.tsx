import { ComboboxField } from '@/components/shared/combobox-field';
import { Field } from '@/components/shared/field';
import { SingleDateField } from '@/components/shared/single-date-field';
import { ToggleField } from '@/components/shared/toggle-field';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { OrangTua } from '@/types/mahasiswa/biodata';
import { Mahasiswa } from '@/types/mahasiswa/mahasiswa';
import { Agama } from '@/types/master-data/referensi/agama';
import { Errors } from '@/types/prodi/kegiatan-akademik/kegiatan';
import { useForm, usePage } from '@inertiajs/react';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Edit from '..';

type OrtuProps = {
    mahasiswa: Mahasiswa;
    agama: Agama[];
    penghasilan: Agama[];
    pekerjaan: Agama[];
    pendidikan: Agama[];
    negara: Agama[];
    provinsi: { id: string; name: string }[];
    orangTua: OrangTua;
};

type LokasiProps = {
    kabupaten: { id: string; name: string }[];
    kecamatan: { id: string; name: string }[];
    kelurahan: { id: string; name: string }[];
};

const Index = () => {
    const { mahasiswa, orangTua, agama, penghasilan, pekerjaan, pendidikan, negara, provinsi } = usePage<OrtuProps>().props;
    const [lokasi, setLokasi] = useState<LokasiProps>({
        kabupaten: [],
        kecamatan: [],
        kelurahan: [],
    });

    useEffect(() => {
        if (orangTua?.provinsi) {
            axios
                .get(route('master-data.lokasi.kabupaten', { id: orangTua.provinsi }))
                .then((response) => {
                    setLokasi((prev) => ({
                        ...prev,
                        kabupaten: response.data,
                    }));
                })
                .catch((error) => {
                    console.error('Error loading kabupaten:', error);
                });
        }

        if (orangTua?.kota) {
            axios
                .get(route('master-data.lokasi.kecamatan', { id: orangTua.kota }))
                .then((response) => {
                    setLokasi((prev) => ({
                        ...prev,
                        kecamatan: response.data,
                    }));
                })
                .catch((error) => {
                    console.error('Error loading kecamatan:', error);
                });
        }
        if (orangTua?.kecamatan) {
            axios
                .get(route('master-data.lokasi.kelurahan', { id: orangTua.kecamatan }))
                .then((response) => {
                    setLokasi((prev) => ({
                        ...prev,
                        kelurahan: response.data,
                    }));
                })
                .catch((error) => {
                    console.error('Error loading kelurahan:', error);
                });
        }
    }, [orangTua?.provinsi, orangTua?.kota, orangTua?.kecamatan]);

    const {
        data,
        setData,
        errors: _errors,
        post,
        // processing,
        // reset,
    } = useForm({
        ayah_nik: orangTua?.ayah_nik ?? '',
        ayah_nama: orangTua?.ayah_nama ?? '',
        ayah_tempat_lahir: orangTua?.ayah_tempat_lahir ?? '',
        ayah_tanggal_lahir: orangTua?.ayah_tanggal_lahir ?? '',
        ayah_agama_id: orangTua?.ayah_agama_id.toString() ?? '',
        ayah_pendidikan_id: orangTua?.ayah_pendidikan_id.toString() ?? '',
        ayah_pekerjaan_id: orangTua?.ayah_pekerjaan_id.toString() ?? '',
        ayah_penghasilan_id: orangTua?.ayah_penghasilan_id.toString() ?? '',
        ayah_status_hidup: (orangTua?.ayah_status_hidup as unknown as boolean) ?? (false as boolean),
        ibu_nik: orangTua?.ibu_nik ?? '',
        ibu_nama: orangTua?.ibu_nama ?? '',
        ibu_tempat_lahir: orangTua?.ibu_tempat_lahir ?? '',
        ibu_tanggal_lahir: orangTua?.ibu_tanggal_lahir ?? '',
        ibu_agama_id: orangTua?.ibu_agama_id.toString() ?? '',
        ibu_pendidikan_id: orangTua?.ibu_pendidikan_id.toString() ?? '',
        ibu_pekerjaan_id: orangTua?.ibu_pekerjaan_id.toString() ?? '',
        ibu_penghasilan_id: orangTua?.ibu_penghasilan_id.toString() ?? '',
        ibu_status_hidup: (orangTua?.ibu_status_hidup as unknown as boolean) ?? (false as boolean),
        alamat: orangTua?.alamat ?? '',
        rt: orangTua?.rt ?? '',
        rw: orangTua?.rw ?? '',
        kode_pos: orangTua?.kode_pos ?? '',
        negara: orangTua?.negara.toString() ?? '',
        provinsi: orangTua?.provinsi.toString() ?? '',
        kota: orangTua?.kota ?? '',
        kecamatan: orangTua?.kecamatan ?? '',
        kelurahan: orangTua?.kelurahan ?? '',

        telepon: orangTua?.telepon ?? '',
        handphone: orangTua?.handphone ?? '',
        email: orangTua?.email ?? '',
    });

    const errors = _errors as Errors;

    const handleProvinsiChange = (value: string) => {
        setData('provinsi', value);

        axios.get(route('master-data.lokasi.kabupaten', { id: value })).then((response) => {
            setLokasi((prev) => ({
                ...prev,
                kabupaten: response.data,
            }));
        });
    };

    const handleKotaChange = (value: string) => {
        setData('kota', value);

        axios.get(route('master-data.lokasi.kecamatan', { id: value })).then((response) => {
            setLokasi((prev) => ({
                ...prev,
                kecamatan: response.data,
            }));
        });
    };

    const handleKecamatanChange = (value: string) => {
        setData('kecamatan', value);

        axios.get(route('master-data.lokasi.kelurahan', { id: value })).then((response) => {
            setLokasi((prev) => ({
                ...prev,
                kelurahan: response.data,
            }));
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        post(route('master-data.mahasiswa.orang-tua.update', { id: mahasiswa?.pmb_id }));
    };

    return (
        <div>
            <Edit />

            <form onSubmit={handleSubmit}>
                <Card className="m-4">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-xl font-semibold text-gray-800">Data Ayah</CardTitle>
                        <CardDescription>Pastikan data sesuai dengan KTP dan KK Ayah</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <Field
                                label="NIK Ayah"
                                placeholder="Masukkan NIK ayah"
                                name="ayah_nik"
                                value={data.ayah_nik}
                                setValue={(value) => setData('ayah_nik', value)}
                                error={errors.ayah_nik}
                            />
                            <Field
                                label="Nama Ayah"
                                placeholder="Masukkan nama ayah"
                                name="ayah_nama"
                                value={data.ayah_nama}
                                setValue={(value) => setData('ayah_nama', value)}
                                error={errors.ayah_nama}
                            />
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <Field
                                    label="Tempat Lahir Ayah"
                                    placeholder="Masukkan tempat lahir ayah"
                                    name="ayah_tempat_lahir"
                                    value={data.ayah_tempat_lahir}
                                    setValue={(value) => setData('ayah_tempat_lahir', value)}
                                    error={errors.ayah_tempat_lahir}
                                />
                                <SingleDateField
                                    label="Tanggal Lahir Ayah"
                                    name="ayah_tanggal_lahir"
                                    value={data.ayah_tanggal_lahir}
                                    setValue={(value) => setData('ayah_tanggal_lahir', value)}
                                    error={errors.ayah_tanggal_lahir}
                                />
                            </div>
                            <ComboboxField
                                label="Agama Ayah"
                                placeholder="Pilih agama ayah"
                                name="ayah_agama_id"
                                value={data.ayah_agama_id}
                                onChange={(value) => setData('ayah_agama_id', value)}
                                options={agama?.map((a) => ({
                                    value: a.id.toString(),
                                    label: a.nama,
                                }))}
                                error={errors.ayah_agama_id}
                            />
                            <ComboboxField
                                label="Pendidikan Ayah"
                                placeholder="Pilih pendidikan ayah"
                                name="ayah_pendidikan_id"
                                value={data.ayah_pendidikan_id}
                                onChange={(value) => setData('ayah_pendidikan_id', value)}
                                options={pendidikan.map((p) => ({
                                    value: p.id.toString(),
                                    label: p.nama,
                                }))}
                                error={errors.ayah_pendidikan_id}
                            />
                            <ComboboxField
                                label="Pekerjaan Ayah"
                                placeholder="Pilih pekerjaan ayah"
                                name="ayah_pekerjaan_id"
                                value={data.ayah_pekerjaan_id}
                                onChange={(value) => setData('ayah_pekerjaan_id', value)}
                                options={pekerjaan?.map((p) => ({
                                    value: p.id.toString(),
                                    label: p.nama,
                                }))}
                                error={errors.ayah_pekerjaan_id}
                            />
                            <ComboboxField
                                label="Penghasilan Ayah"
                                placeholder="Pilih penghasilan ayah"
                                name="ayah_penghasilan_id"
                                value={data.ayah_penghasilan_id}
                                onChange={(value) => setData('ayah_penghasilan_id', value)}
                                options={penghasilan?.map((p) => ({
                                    value: p.id.toString(),
                                    label: p.nama,
                                }))}
                                error={errors.ayah_penghasilan_id}
                            />
                            <ToggleField
                                label="Hidup Ayah"
                                name="ayah_status_hidup"
                                checked={data.ayah_status_hidup}
                                onChange={(value) => setData('ayah_status_hidup', value)}
                            />
                        </div>
                    </CardContent>
                </Card>
                <Card className="m-4">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-xl font-semibold text-gray-800">Data Ibu</CardTitle>
                        <CardDescription>Pastikan data sesuai dengan KTP dan KK Ibu</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <Field
                                label="NIK Ibu"
                                placeholder="Masukkan NIK ibu"
                                name="ibu_nik"
                                value={data.ibu_nik}
                                setValue={(value) => setData('ibu_nik', value)}
                                error={errors.ibu_nik}
                            />
                            <Field
                                label="Nama Ibu"
                                placeholder="Masukkan nama ibu"
                                name="ibu_nama"
                                value={data.ibu_nama}
                                setValue={(value) => setData('ibu_nama', value)}
                                error={errors.ibu_nama}
                            />
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <Field
                                    label="Tempat Lahir Ibu"
                                    placeholder="Masukkan tempat lahir ibu"
                                    name="ibu_tempat_lahir"
                                    value={data.ibu_tempat_lahir}
                                    setValue={(value) => setData('ibu_tempat_lahir', value)}
                                    error={errors.ibu_tempat_lahir}
                                />
                                <SingleDateField
                                    label="Tanggal Lahir Ibu"
                                    name="ibu_tanggal_lahir"
                                    value={data.ibu_tanggal_lahir}
                                    setValue={(value) => setData('ibu_tanggal_lahir', value)}
                                    error={errors.ibu_tanggal_lahir}
                                />
                            </div>
                            <ComboboxField
                                label="Agama Ibu"
                                placeholder="Pilih agama ibu"
                                name="ibu_agama_id"
                                value={data.ibu_agama_id}
                                onChange={(value) => setData('ibu_agama_id', value)}
                                options={agama?.map((a) => ({
                                    value: a.id.toString(),
                                    label: a.nama,
                                }))}
                                error={errors.ayah_agama_id}
                            />
                            <ComboboxField
                                label="Pendidikan Ibu"
                                placeholder="Pilih pendidikan ibu"
                                name="ibu_pendidikan_id"
                                value={data.ibu_pendidikan_id}
                                onChange={(value) => setData('ibu_pendidikan_id', value)}
                                options={pendidikan.map((p) => ({
                                    value: p.id.toString(),
                                    label: p.nama,
                                }))}
                                error={errors.ibu_pendidikan_id}
                            />
                            <ComboboxField
                                label="Pekerjaan Ibu"
                                placeholder="Pilih pekerjaan ibu"
                                name="ibu_pekerjaan_id"
                                value={data.ibu_pekerjaan_id}
                                onChange={(value) => setData('ibu_pekerjaan_id', value)}
                                options={pekerjaan?.map((p) => ({
                                    value: p.id.toString(),
                                    label: p.nama,
                                }))}
                                error={errors.ibu_pekerjaan_id}
                            />
                            <ComboboxField
                                label="Penghasilan Ibu"
                                placeholder="Pilih penghasilan ayah"
                                name="ibu_penghasilan_id"
                                value={data.ibu_penghasilan_id}
                                onChange={(value) => setData('ibu_penghasilan_id', value)}
                                options={penghasilan?.map((p) => ({
                                    value: p.id.toString(),
                                    label: p.nama,
                                }))}
                                error={errors.ibu_penghasilan_id}
                            />
                            <ToggleField
                                label="Hidup Ibu"
                                name="ibu_status_hidup"
                                checked={data.ibu_status_hidup}
                                onChange={(value) => setData('ibu_status_hidup', value)}
                            />
                        </div>
                    </CardContent>
                </Card>

                <Card className="m-4">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-xl font-semibold text-gray-800">Alamat Orang Tua</CardTitle>
                        <CardDescription>Pastikan data sesuai</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <ComboboxField
                                label="Negara"
                                placeholder="Pilih negara"
                                name="negara"
                                value={data.negara}
                                onChange={(value) => setData('negara', value)}
                                options={negara.map((item) => ({
                                    value: item.id.toString(),
                                    label: item.nama,
                                }))}
                                error={errors.negara}
                            />
                            <ComboboxField
                                label="Provinsi"
                                placeholder="Pilih provinsi"
                                name="provinsi"
                                value={data.provinsi}
                                onChange={(value) => handleProvinsiChange(value)}
                                options={provinsi.map((item) => ({
                                    label: item.name,
                                    value: item.id.toString(),
                                }))}
                                error={errors.provinsi}
                            />
                            <ComboboxField
                                label="Kota"
                                placeholder="Pilih kota"
                                name="kota"
                                value={data.kota}
                                onChange={(value) => handleKotaChange(value)}
                                options={lokasi.kabupaten.map((item) => ({
                                    label: item.name,
                                    value: item.id.toString(),
                                }))}
                                error={errors.kota}
                            />
                            <ComboboxField
                                label="Kecamatan"
                                placeholder="Pilih kecamatan"
                                name="kecamatan"
                                value={data.kecamatan}
                                onChange={(value) => handleKecamatanChange(value)}
                                options={lokasi.kecamatan.map((item) => ({
                                    label: item.name,
                                    value: item.id.toString(),
                                }))}
                                error={errors.kecamatan}
                            />
                            <ComboboxField
                                label="Kelurahan"
                                placeholder="Pilih kelurahan"
                                name="kelurahan"
                                value={data.kelurahan}
                                onChange={(value) => setData('kelurahan', value)}
                                options={lokasi.kelurahan.map((item) => ({
                                    label: item.name,
                                    value: item.id.toString(),
                                }))}
                                error={errors.kelurahan}
                            />
                            <Field
                                label="Alamat"
                                placeholder="Masukkan alamat"
                                name="alamat"
                                value={data.alamat}
                                setValue={(value) => setData('alamat', value)}
                                error={errors.alamat}
                            />
                            <Field
                                label="RT"
                                placeholder="Masukkan RT"
                                name="rt"
                                value={data.rt}
                                setValue={(value) => setData('rt', value)}
                                error={errors.rt}
                            />
                            <Field
                                label="RW"
                                placeholder="Masukkan RW"
                                name="rw"
                                value={data.rw}
                                setValue={(value) => setData('rw', value)}
                                error={errors.rw}
                            />
                            <Field
                                label="Kode Pos"
                                placeholder="Masukkan Kode Pos"
                                name="kode_pos"
                                value={data.kode_pos}
                                setValue={(value) => setData('kode_pos', value)}
                                error={errors.kode_pos}
                            />
                            <Field
                                label="telepon"
                                placeholder="Masukkan telepon"
                                name="telepon"
                                value={data.telepon}
                                setValue={(value) => setData('telepon', value)}
                                error={errors.telepon}
                            />
                            <Field
                                label="handphone"
                                placeholder="Masukkan handphone"
                                name="handphone"
                                value={data.handphone}
                                setValue={(value) => setData('handphone', value)}
                                error={errors.handphone}
                            />
                            <Field
                                label="email"
                                placeholder="Masukkan email"
                                name="email"
                                value={data.email}
                                setValue={(value) => setData('email', value)}
                                error={errors.email}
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
