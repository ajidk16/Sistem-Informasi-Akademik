import { ComboboxField } from '@/components/shared/combobox-field';
import { DynamicRadioGroup } from '@/components/shared/dynamic-radio-group';
import { Field } from '@/components/shared/field';
import { SingleDateField } from '@/components/shared/single-date-field';
import TextareaField from '@/components/shared/textarea-field';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { Biodata } from '@/types/mahasiswa/biodata';
import { Mahasiswa } from '@/types/mahasiswa/mahasiswa';
import { Agama } from '@/types/master-data/referensi/agama';
import { Errors } from '@/types/prodi/kegiatan-akademik/kegiatan';
import { useForm, usePage } from '@inertiajs/react';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';
import Edit from '..';

type PribadiProps = {
    mahasiswa: Mahasiswa;
    agama: Agama[];
    negara: Agama[];
    provinsi: { id: string; name: string }[];
    biodata: Biodata;
};

type LokasiProps = {
    kabupaten: { id: string; name: string }[];
    kecamatan: { id: string; name: string }[];
    kelurahan: { id: string; name: string }[];
};

const options = {
    onSuccess: () => {
        toast.success('Data berhasil disimpan');
    },
    preserveState: true,
};

const Index = () => {
    const { biodata, agama, negara, provinsi } = usePage<PribadiProps>().props;

    const [lokasi, setLokasi] = useState<LokasiProps>({
        kabupaten: [],
        kecamatan: [],
        kelurahan: [],
    });

    useEffect(() => {
        if (biodata?.provinsi) {
            axios
                .get(route('master-data.lokasi.kabupaten', { id: biodata.provinsi }))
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

        if (biodata?.kota) {
            axios
                .get(route('master-data.lokasi.kecamatan', { id: biodata.kota }))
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
        if (biodata?.kecamatan) {
            axios
                .get(route('master-data.lokasi.kelurahan', { id: biodata.kecamatan }))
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
    }, [biodata?.provinsi, biodata?.kota, biodata?.kecamatan]);

    const {
        data,
        setData,
        errors: _errors,
        post,
        processing,
    } = useForm({
        nokk: biodata?.nokk ?? '',
        sim: biodata?.sim ?? '',
        nik: biodata?.nik ?? '',
        npwp: biodata?.npwp ?? '',
        kps: biodata?.kps ?? '',
        vaksinasi: biodata?.vaksinasi ?? '',
        nama: biodata?.nama ?? '',
        nama_panggilan: biodata?.nama_panggilan ?? '',
        jenis_kelamin: biodata?.jenis_kelamin ?? '',
        agama_id: biodata?.agama_id?.toString() ?? '',
        status_pernikahan: biodata?.status_pernikahan ?? '',
        tempat_lahir: biodata?.tempat_lahir ?? '',
        tanggal_lahir: biodata?.tanggal_lahir ?? '',
        negara_id: biodata?.negara_id?.toString() ?? '',
        provinsi: biodata?.provinsi?.toString() ?? '',
        kota: biodata?.kota?.toString() ?? '',
        kecamatan: biodata?.kecamatan?.toString() ?? '',
        kelurahan: biodata?.kelurahan?.toString() ?? '',
        dusun: biodata?.dusun ?? '',
        rt: biodata?.rt ?? '',
        rw: biodata?.rw ?? '',
        kode_pos: biodata?.kode_pos ?? '',
        alamat: biodata?.alamat ?? '',
        whatsapp: biodata?.whatsapp ?? '',
        email: biodata?.email ?? '',
        suku: biodata?.suku?.toString() ?? '',
        ukuran_baju: biodata?.ukuran_baju ?? '',
        ukuran_almamater: biodata?.ukuran_almamater ?? '',
        berat_badan: biodata?.berat_badan ?? '',
        tinggi_badan: biodata?.tinggi_badan ?? '',
    });

    const errors = _errors as Errors;

    const handleProvinsiChange = (value: string) => {
        setData('provinsi', value);

        axios.get(route('master-data.lokasi.kabupaten', { id: value })).then((response) => {
            console.log('mantap ', response.data);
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

        if (biodata?.id) {
            post(route('master-data.mahasiswa.pribadi.update', { id: biodata?.id }), options);
        }
    };

    return (
        <div>
            <Edit />
            <Card className="m-4">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-xl font-semibold text-gray-800">Data Pribadi</CardTitle>
                    <CardDescription>Pastikan data sesuai dengan kartu identitas (KTP) yang Anda miliki</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <Field
                                label="No. Kartu Keluarga"
                                placeholder="Masukkan no. kartu keluarga"
                                name="nokk"
                                value={data.nokk}
                                setValue={(value) => setData('nokk', value)}
                                error={errors.nokk}
                            />
                            <Field
                                label="No. SIM"
                                placeholder="Masukkan no. sim"
                                name="sim"
                                value={data.sim}
                                setValue={(value) => setData('sim', value)}
                                error={errors.sim}
                            />
                            <Field
                                label="No. KTP"
                                placeholder="Masukkan no. ktp"
                                name="nik"
                                value={data.nik}
                                setValue={(value) => setData('nik', value)}
                                error={errors.nik}
                            />
                            <Field
                                label="No. NPWP"
                                placeholder="Masukkan no. npwp"
                                name="npwp"
                                value={data.npwp}
                                setValue={(value) => setData('npwp', value)}
                                error={errors.npwp}
                            />
                            <Field
                                label="No. KPS"
                                placeholder="Masukkan no. kps"
                                name="kps"
                                value={data.kps}
                                setValue={(value) => setData('kps', value)}
                                error={errors.kps}
                            />
                            <Field
                                label="Nama"
                                placeholder="Masukkan nama"
                                name="nama"
                                value={data.nama}
                                setValue={(value) => setData('nama', value)}
                                error={errors.nama}
                            />
                            <div className="col-span-2 grid grid-cols-1 gap-4 md:grid-cols-4">
                                <Field
                                    label="No. Vaksinasi"
                                    placeholder="Masukkan no. vaksinasi"
                                    name="vaksinasi"
                                    value={data.vaksinasi}
                                    setValue={(value) => setData('vaksinasi', value)}
                                    error={errors.vaksinasi}
                                />
                                <Field
                                    label="Nama Panggilan"
                                    placeholder="Masukkan nama panggilan"
                                    name="nama_panggilan"
                                    value={data.nama_panggilan}
                                    setValue={(value) => setData('nama_panggilan', value)}
                                    error={errors.nama_panggilan}
                                />
                                <Field
                                    label="Tempat Lahir"
                                    placeholder="Masukkan tempat lahir"
                                    name="tempat_lahir"
                                    value={data.tempat_lahir}
                                    setValue={(value) => setData('tempat_lahir', value)}
                                    error={errors.tempat_lahir}
                                />
                                <SingleDateField
                                    label="Tanggal Lahir"
                                    value={data.tanggal_lahir}
                                    setValue={(value) => setData('tanggal_lahir', value)}
                                    error={errors.tanggal_lahir}
                                />
                                <DynamicRadioGroup
                                    orientation="vertical"
                                    label="Jenis Kelamin"
                                    options={[
                                        { id: 't1', value: 'Laki-laki', label: 'Laki-laki' },
                                        { id: 't2', value: 'Perempuan', label: 'Perempuan' },
                                    ]}
                                    defaultValue={data.jenis_kelamin}
                                    onValueChange={(value) => setData('jenis_kelamin', value)}
                                />
                                <ComboboxField
                                    label="Agama"
                                    placeholder="Pilih agama"
                                    name="agama_id"
                                    value={data.agama_id}
                                    onChange={(value) => setData('agama_id', value)}
                                    options={agama.map((item) => ({
                                        label: item.nama,
                                        value: item.id.toString(),
                                    }))}
                                    error={errors.agama_id}
                                />
                                <ComboboxField
                                    label="Status Pernikahan"
                                    placeholder="Pilih status pernikahan"
                                    name="status_pernikahan"
                                    value={data.status_pernikahan}
                                    onChange={(value) => setData('status_pernikahan', value)}
                                    options={[
                                        { label: 'Belum Menikah', value: 'Belum Menikah' },
                                        { label: 'Menikah', value: 'Menikah' },
                                        { label: 'Cerai', value: 'Cerai' },
                                    ]}
                                    error={errors.status_pernikahan}
                                />
                                <ComboboxField
                                    label="Negara"
                                    placeholder="Pilih negara"
                                    name="negara_id"
                                    value={data.negara_id}
                                    onChange={(value) => setData('negara_id', value)}
                                    options={negara.map((item) => ({
                                        value: item.id.toString(),
                                        label: item.nama,
                                    }))}
                                    error={errors.negara_id}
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
                                    label="Kode Pos"
                                    placeholder="Masukkan kode pos"
                                    name="kode_pos"
                                    value={data.kode_pos}
                                    setValue={(value) => setData('kode_pos', value)}
                                    error={errors.kode_pos}
                                />
                                <Field
                                    label="Dusun"
                                    placeholder="Masukkan dusun"
                                    name="dusun"
                                    value={data.dusun}
                                    setValue={(value) => setData('dusun', value)}
                                    error={errors.dusun}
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
                                <TextareaField
                                    label="Alamat Lengkap"
                                    placeholder="Masukkan alamat lengkap"
                                    name="alamat"
                                    value={data.alamat}
                                    setValue={(value) => setData('alamat', value)}
                                    error={errors.alamat}
                                />
                                <Field
                                    label="phone/whatsapp"
                                    placeholder="Masukkan phone/whatsapp"
                                    name="whatsapp"
                                    value={data.whatsapp}
                                    setValue={(value) => setData('whatsapp', value)}
                                    error={errors.whatsapp}
                                />
                                <Field
                                    label="email"
                                    placeholder="Masukkan email"
                                    name="email"
                                    value={data.email}
                                    setValue={(value) => setData('email', value)}
                                    error={errors.email}
                                />
                                <Field
                                    label="suku"
                                    placeholder="Masukkan suku"
                                    name="suku"
                                    value={data.suku}
                                    setValue={(value) => setData('suku', value)}
                                    error={errors.suku}
                                />
                                <ComboboxField
                                    label="Baju"
                                    placeholder="Pilih ukuran_baju"
                                    name="ukuran_baju"
                                    value={data.ukuran_baju}
                                    onChange={(value) => setData('ukuran_baju', value)}
                                    options={[
                                        { value: 'S', label: 'S' },
                                        { value: 'M', label: 'M' },
                                        { value: 'L', label: 'L' },
                                        { value: 'XL', label: 'XL' },
                                        { value: 'XXL', label: 'XXL' },
                                    ]}
                                    error={errors.ukuran_baju}
                                />
                                <ComboboxField
                                    label="ukuran_almamater"
                                    placeholder="Pilih ukuran_almamater"
                                    name="ukuran_almamater"
                                    value={data.ukuran_almamater}
                                    onChange={(value) => setData('ukuran_almamater', value)}
                                    options={[
                                        { value: 'S', label: 'Almamater S' },
                                        { value: 'M', label: 'Almamater M' },
                                        { value: 'L', label: 'Almamater L' },
                                        { value: 'XL', label: 'Almamater XL' },
                                        { value: 'XXL', label: 'Almamater XXL' },
                                    ]}
                                    error={errors.ukuran_almamater}
                                />
                                <Field
                                    label="Berat Badan"
                                    placeholder="Masukkan berat badan"
                                    name="berat_badan"
                                    type="number"
                                    value={data.berat_badan}
                                    setValue={(value) => setData('berat_badan', Number(value))}
                                    error={errors.berat_badan}
                                />
                                <Field
                                    label="Tinggi Badan"
                                    placeholder="Masukkan tinggi badan"
                                    name="tinggi_badan"
                                    type="number"
                                    value={data.tinggi_badan}
                                    setValue={(value) => setData('tinggi_badan', Number(value))}
                                    error={errors.tinggi_badan}
                                />
                            </div>
                        </div>
                        <div className="mt-4 flex justify-start gap-4">
                            <Button type="reset" variant="outline" onClick={() => history.back()}>
                                Kembali
                            </Button>
                            <Button type="submit" disabled={processing}>
                                Simpan
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
