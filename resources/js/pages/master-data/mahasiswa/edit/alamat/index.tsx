import { useForm, usePage } from '@inertiajs/react';
import axios from 'axios';
import React, { useEffect, useState } from 'react';

import { ComboboxField } from '@/components/shared/combobox-field';
import { Field } from '@/components/shared/field';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';

import { BiodataKantor, BiodataMenetap } from '@/types/mahasiswa/biodata';
import { Agama } from '@/types/master-data/referensi/agama';
import { Errors } from '@/types/prodi/kegiatan-akademik/kegiatan';
import Edit from '..';

type AlamatProps = {
    tempat_tinggal: Agama[];
    transportasi: Agama[];
    negara: Agama[];
    provinsi: { id: string; name: string }[];
    biodata_menetap: BiodataMenetap;
    biodata_kantor: BiodataKantor;
};

type LokasiProps = {
    kabupaten: { id: string; name: string }[];
    kecamatan: { id: string; name: string }[];
    kelurahan: { id: string; name: string }[];
    kabupaten_kantor: { id: string; name: string }[];
    kecamatan_kantor: { id: string; name: string }[];
    kelurahan_kantor: { id: string; name: string }[];
};

const Index = () => {
    const { negara, biodata_menetap, biodata_kantor, provinsi, tempat_tinggal, transportasi } = usePage<AlamatProps>().props;

    const [lokasi, setLokasi] = useState<LokasiProps>({
        kabupaten: [],
        kecamatan: [],
        kelurahan: [],
        kabupaten_kantor: [],
        kecamatan_kantor: [],
        kelurahan_kantor: [],
    });

    const fetchKabupaten = async (provinsiId: string) => {
        const { data } = await axios.get(route('master-data.lokasi.kabupaten', { id: provinsiId }));
        setLokasi((prev) => ({ ...prev, kabupaten_kantor: data }));
    };

    const fetchKecamatan = async (kotaId: string) => {
        const { data } = await axios.get(route('master-data.lokasi.kecamatan', { id: kotaId }));
        setLokasi((prev) => ({ ...prev, kecamatan_kantor: data }));
    };

    const fetchKelurahan = async (kecamatanId: string) => {
        const { data } = await axios.get(route('master-data.lokasi.kelurahan', { id: kecamatanId }));
        setLokasi((prev) => ({ ...prev, kelurahan_kantor: data }));
    };

    useEffect(() => {
        if (biodata_kantor?.province_id) fetchKabupaten(biodata_kantor.province_id);
        if (biodata_kantor?.kota_id) fetchKecamatan(biodata_kantor.kota_id);
        if (biodata_kantor?.kecamatan_id) fetchKelurahan(biodata_kantor.kecamatan_id);
    }, [biodata_kantor?.province_id, biodata_kantor?.kota_id, biodata_kantor?.kecamatan_id]);

    useEffect(() => {
        if (biodata_menetap?.province_id) {
            axios.get(route('master-data.lokasi.kabupaten', { id: biodata_menetap.province_id })).then(({ data }) => {
                setLokasi((prev) => ({ ...prev, kabupaten: data }));
            });
        }

        if (biodata_menetap?.kota) {
            axios.get(route('master-data.lokasi.kecamatan', { id: biodata_menetap.kota })).then(({ data }) => {
                setLokasi((prev) => ({ ...prev, kecamatan: data }));
            });
        }

        if (biodata_menetap?.kecamatan) {
            axios.get(route('master-data.lokasi.kelurahan', { id: biodata_menetap.kecamatan })).then(({ data }) => {
                setLokasi((prev) => ({ ...prev, kelurahan: data }));
            });
        }
    }, [biodata_menetap?.province_id, biodata_menetap?.kota, biodata_menetap?.kecamatan]);

    const {
        data,
        setData,
        errors: _errors,
        post,
    } = useForm({
        jenis_tempat_tinggal_id: biodata_menetap?.jenis_tempat_tinggal_id?.toString() ?? '',
        alat_transportasi_id: biodata_menetap?.alat_transportasi_id?.toString() ?? '',
        alamat: biodata_menetap?.alamat ?? '',
        rt: biodata_menetap?.rt ?? '',
        rw: biodata_menetap?.rw ?? '',
        kode_pos: biodata_menetap?.kode_pos ?? '',
        negara: biodata_menetap?.negara?.toString() ?? '',
        province_id: biodata_menetap?.province_id?.toString() ?? '',
        kota: biodata_menetap?.kota?.toString() ?? '',
        kecamatan: biodata_menetap?.kecamatan?.toString() ?? '',
        kelurahan: biodata_menetap?.kelurahan?.toString() ?? '',
        telepon: '',
        nama_kantor: biodata_kantor?.name ?? '',
        alamat_kantor: biodata_kantor?.alamat ?? '',
        rt_kantor: biodata_kantor?.rt ?? '',
        rw_kantor: biodata_kantor?.rw ?? '',
        kota_kantor: biodata_kantor?.kota_id?.toString() ?? '',
        kode_pos_kantor: biodata_kantor?.kode_pos?.toString() ?? '',
        kelurahan_kantor: biodata_kantor?.desa_id?.toString() ?? '',
        kecamatan_kantor: biodata_kantor?.kecamatan_id?.toString() ?? '',
        provinsi_kantor: biodata_kantor?.province_id?.toString() ?? '',
        negara_kantor: biodata_kantor?.negara_id?.toString() ?? '',
        telepon_kantor: biodata_kantor?.phone ?? '',
    });

    const errors = _errors as Errors;

    const handleProvinsiChange = async (value: string) => {
        setData('province_id', value);
        const { data } = await axios.get(route('master-data.lokasi.kabupaten', { id: value }));
        setLokasi((prev) => ({ ...prev, kabupaten: data }));
    };

    const handleKotaChange = async (value: string) => {
        setData('kota', value);
        const { data } = await axios.get(route('master-data.lokasi.kecamatan', { id: value }));
        setLokasi((prev) => ({ ...prev, kecamatan: data }));
    };

    const handleKecamatanChange = async (value: string) => {
        setData('kecamatan', value);
        const { data } = await axios.get(route('master-data.lokasi.kelurahan', { id: value }));
        setLokasi((prev) => ({ ...prev, kelurahan: data }));
    };

    const handleProvinsiKantor = (value: string) => {
        setData('provinsi_kantor', value);
        fetchKabupaten(value);
    };

    const handleKotaKantor = (value: string) => {
        setData('kota_kantor', value);
        fetchKecamatan(value);
    };

    const handleKecamatanKantor = (value: string) => {
        setData('kecamatan_kantor', value);
        fetchKelurahan(value);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('master-data.mahasiswa.alamat.update', { id: biodata_menetap?.biodata_id }));
    };

    const mapToOptions = (arr: { id: number; nama: string }[]) => arr.map((item) => ({ value: item.id.toString(), label: item.nama }));

    return (
        <div>
            <Edit />

            <form onSubmit={handleSubmit}>
                {/* Alamat Menetap */}
                <Card className="m-4">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-xl font-semibold text-gray-800">
                            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100">
                                <svg className="h-3 w-3 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                                    />
                                </svg>
                            </div>
                            Alamat Menetap
                        </CardTitle>
                        <CardDescription>Pastikan selalu di update jika sudah berpindah lokasi</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <ComboboxField
                                label="Tempat Tinggal"
                                name="jenis_tempat_tinggal_id"
                                value={data.jenis_tempat_tinggal_id}
                                onChange={(v) => setData('jenis_tempat_tinggal_id', v)}
                                options={mapToOptions(tempat_tinggal)}
                                error={errors.jenis_tempat_tinggal_id}
                            />
                            <ComboboxField
                                label="Alat Transportasi"
                                name="alat_transportasi_id"
                                value={data.alat_transportasi_id}
                                onChange={(v) => setData('alat_transportasi_id', v)}
                                options={mapToOptions(transportasi)}
                                error={errors.alat_transportasi_id}
                            />
                        </div>

                        <div className="space-y-4">
                            <h4 className="border-b border-gray-200 pb-2 text-sm font-medium text-gray-700">Detail Lokasi</h4>
                            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                                <ComboboxField
                                    label="Negara"
                                    name="negara"
                                    value={data.negara}
                                    onChange={(v) => setData('negara', v)}
                                    options={mapToOptions(negara)}
                                    error={errors.negara}
                                />
                                <ComboboxField
                                    label="Provinsi"
                                    name="province_id"
                                    value={data.province_id}
                                    onChange={handleProvinsiChange}
                                    options={provinsi.map((p) => ({ value: p.id.toString(), label: p.name }))}
                                    error={errors.province_id}
                                />
                                <ComboboxField
                                    label="Kota"
                                    name="kota"
                                    value={data.kota}
                                    onChange={handleKotaChange}
                                    options={lokasi.kabupaten.map((k) => ({ value: k.id.toString(), label: k.name }))}
                                    error={errors.kota}
                                />
                                <ComboboxField
                                    label="Kecamatan"
                                    name="kecamatan"
                                    value={data.kecamatan}
                                    onChange={handleKecamatanChange}
                                    options={lokasi.kecamatan.map((k) => ({ value: k.id.toString(), label: k.name }))}
                                    error={errors.kecamatan}
                                />
                                <ComboboxField
                                    label="Kelurahan"
                                    name="kelurahan"
                                    value={data.kelurahan}
                                    onChange={(v) => setData('kelurahan', v)}
                                    options={lokasi.kelurahan.map((k) => ({ value: k.id.toString(), label: k.name }))}
                                    error={errors.kelurahan}
                                />
                                <Field
                                    label="RT"
                                    name="rt"
                                    placeholder="Masukkan RT"
                                    value={data.rt}
                                    setValue={(v) => setData('rt', v)}
                                    error={errors.rt}
                                />
                                <Field
                                    label="RW"
                                    name="rw"
                                    placeholder="Masukkan RW"
                                    value={data.rw}
                                    setValue={(v) => setData('rw', v)}
                                    error={errors.rw}
                                />
                                <Field
                                    label="Kode Pos"
                                    name="kode_pos"
                                    value={data.kode_pos}
                                    setValue={(v) => setData('kode_pos', v)}
                                    error={errors.kode_pos}
                                />
                            </div>
                        </div>

                        <Field
                            label="Alamat Lengkap"
                            name="alamat"
                            value={data.alamat}
                            setValue={(v) => setData('alamat', v)}
                            error={errors.alamat}
                        />
                    </CardContent>
                </Card>

                {/* Alamat Kantor */}
                <Card className="m-4">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-xl font-semibold text-gray-800">
                            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100">
                                <svg className="h-3 w-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                                    />
                                </svg>
                            </div>
                            Alamat Kantor
                        </CardTitle>
                        <CardDescription>Informasi tempat kerja atau kantor saat ini</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <Field
                                label="Nama Perusahaan/Instansi"
                                name="nama_kantor"
                                value={data.nama_kantor}
                                setValue={(v) => setData('nama_kantor', v)}
                                error={errors.nama_kantor}
                            />
                            <Field
                                label="Alamat Kantor"
                                name="alamat_kantor"
                                value={data.alamat_kantor}
                                setValue={(v) => setData('alamat_kantor', v)}
                                error={errors.alamat_kantor}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                            <ComboboxField
                                label="Negara"
                                name="negara_kantor"
                                value={data.negara_kantor}
                                onChange={(v) => setData('negara_kantor', v)}
                                options={mapToOptions(negara)}
                                error={errors.negara_kantor}
                            />
                            <ComboboxField
                                label="Provinsi"
                                name="provinsi_kantor"
                                value={data.provinsi_kantor}
                                onChange={handleProvinsiKantor}
                                options={provinsi.map((p) => ({ value: p.id.toString(), label: p.name }))}
                                error={errors.provinsi_kantor}
                            />
                            <ComboboxField
                                label="Kota"
                                name="kota_kantor"
                                value={data.kota_kantor}
                                onChange={handleKotaKantor}
                                options={lokasi.kabupaten_kantor.map((k) => ({ value: k.id.toString(), label: k.name }))}
                                error={errors.kota_kantor}
                            />
                            <ComboboxField
                                label="Kecamatan"
                                name="kecamatan_kantor"
                                value={data.kecamatan_kantor}
                                onChange={handleKecamatanKantor}
                                options={lokasi.kecamatan_kantor.map((k) => ({ value: k.id.toString(), label: k.name }))}
                                error={errors.kecamatan_kantor}
                            />
                            <ComboboxField
                                label="Kelurahan"
                                name="kelurahan_kantor"
                                value={data.kelurahan_kantor}
                                onChange={(v) => setData('kelurahan_kantor', v)}
                                options={lokasi.kelurahan_kantor.map((k) => ({ value: k.id.toString(), label: k.name }))}
                                error={errors.kelurahan_kantor}
                            />
                            <Field
                                label="Kode Pos"
                                name="kode_pos_kantor"
                                value={data.kode_pos_kantor}
                                setValue={(v) => setData('kode_pos_kantor', v)}
                                error={errors.kode_pos_kantor}
                            />
                            <Field
                                label="RT"
                                name="rt_kantor"
                                value={data.rt_kantor}
                                setValue={(v) => setData('rt_kantor', v)}
                                error={errors.rt_kantor}
                            />
                            <Field
                                label="RW"
                                name="rw_kantor"
                                value={data.rw_kantor}
                                setValue={(v) => setData('rw_kantor', v)}
                                error={errors.rw_kantor}
                            />
                        </div>

                        <Field
                            label="Telepon Kantor"
                            name="telepon_kantor"
                            value={data.telepon_kantor}
                            setValue={(v) => setData('telepon_kantor', v)}
                            error={errors.telepon_kantor}
                        />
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
