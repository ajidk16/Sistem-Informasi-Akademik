 
import { FieldConfig, InputGenerator } from '@/components/shared/input-generator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import api from '@/lib/clients/api';
import { FormulirPmb } from '@/types/kapmb/setup-pmb/formulir-pmb';
import { Biodata } from '@/types/mahasiswa/biodata';
import { Fragment, useMemo } from 'react';
import { toast } from 'sonner';
import EditFormulirPmb from '..';

type DataKependudukanProps = {
    dataKependudukan: Biodata | null;
    formulir_pmb: FormulirPmb;
};

const DataKependudukan = ({ dataKependudukan, formulir_pmb }: DataKependudukanProps) => {
    console.log('data kependudukan:', dataKependudukan);

    const kependudukanFields: FieldConfig[] = useMemo(
        () => [
            {
                name: 'nokk',
                label: 'No. Kartu Keluarga',
                type: 'text',
                required: true,
                placeholder: 'Masukkan no. kartu keluarga',
                defaultValue: dataKependudukan?.nokk ?? '',
                colSpan: 2,
            },
            {
                name: 'nik',
                label: 'No. Induk Keluarga (NIK)',
                placeholder: 'Masukkan no. induk keluarga',
                defaultValue: dataKependudukan?.nik ?? '',
                type: 'text',
                required: false,
                colSpan: 2,
            },
            {
                name: 'nama',
                label: 'Nama Sesuai KTP',
                placeholder: 'Masukkan nama sesuai KTP',
                defaultValue: dataKependudukan?.nama ?? '',
                type: 'text',
                required: true,
                colSpan: 2,
            },
            {
                name: 'tempat_lahir',
                label: 'Tempat Lahir',
                placeholder: 'Masukkan tempat lahir',
                defaultValue: dataKependudukan?.tempat_lahir ?? '',
                type: 'text',
                required: true,
                colSpan: 2,
            },
            {
                name: 'tanggal_lahir',
                label: 'Tanggal Lahir',
                placeholder: 'Masukkan tanggal lahir',
                defaultValue: dataKependudukan?.tanggal_lahir ?? '',
                type: 'datetime',
                required: true,
                colSpan: 2,
            },
            {
                name: 'jenis_kelamin',
                label: 'Jenis Kelamin',
                placeholder: 'Pilih jenis kelamin',
                defaultValue: dataKependudukan?.jenis_kelamin ?? '',
                type: 'combobox',
                options: [
                    { label: 'Laki-laki', value: 'L' },
                    { label: 'Perempuan', value: 'P' },
                ],
                required: true,
                colSpan: 2,
            },
            {
                name: 'email',
                label: 'Email',
                placeholder: 'Masukkan email',
                defaultValue: dataKependudukan?.email ?? '',
                type: 'text',
                required: true,
                colSpan: 2,
            },
            {
                name: 'whatsapp',
                label: 'WhatsApp',
                placeholder: 'Masukkan nomor WhatsApp',
                defaultValue: dataKependudukan?.whatsapp ?? '',
                type: 'text',
                required: true,
                colSpan: 2,
            },
            {
                name: 'agama_id',
                label: 'Agama',
                placeholder: 'Pilih agama',
                defaultValue: dataKependudukan?.agama_id ?? '',
                type: 'combobox',
                endpoint: route('filter.agama').toString() ?? '',
                searchKey: 'q',
                delay: 300,
                required: true,
                colSpan: 2,
            },
            {
                name: 'gol_darah',
                label: 'Golongan Darah',
                placeholder: 'Pilih golongan darah',
                defaultValue: dataKependudukan?.gol_darah ?? '',
                type: 'text',
                required: true,
            },
            {
                name: 'berat_badan',
                label: 'Berat Badan (kg)',
                placeholder: 'Masukkan berat badan',
                defaultValue: dataKependudukan?.berat_badan ?? '',
                type: 'number',
                required: true,
            },
            {
                name: 'tinggi_badan',
                label: 'Tinggi Badan (cm)',
                placeholder: 'Masukkan tinggi badan',
                defaultValue: dataKependudukan?.tinggi_badan ?? '',
                type: 'number',
                required: true,
            },
            {
                name: 'ukuran_baju',
                label: 'Ukuran Baju',
                placeholder: 'Masukkan ukuran baju',
                defaultValue: dataKependudukan?.ukuran_baju ?? '',
                type: 'combobox',
                endpoint: route('filter.ukuran-baju').toString() ?? '',
                searchKey: 'q',
                delay: 300,
                required: true,
            },
            {
                name: 'ukuran_almamater',
                label: 'Ukuran Almamater',
                placeholder: 'Masukkan ukuran almamater',
                defaultValue: dataKependudukan?.ukuran_almamater ?? '',
                type: 'combobox',
                endpoint: route('filter.ukuran-baju').toString() ?? '',
                searchKey: 'q',
                delay: 300,
                required: true,
            },
            {
                name: 'status_sipil',
                label: 'Status Sipil',
                placeholder: 'Pilih status sipil',
                defaultValue: dataKependudukan?.status_sipil ?? '',
                type: 'combobox',
                endpoint: route('filter.status-sipil').toString() ?? '',
                searchKey: 'q',
                delay: 300,
                required: true,
            },
            {
                name: 'negara_id',
                label: 'Kewarganegaraan',
                placeholder: 'Pilih kewarganegaraan',
                defaultValue: dataKependudukan?.negara_id ?? '',
                type: 'combobox',
                endpoint: route('filter.negara').toString() ?? '',
                searchKey: 'q',
                delay: 300,
                required: true,
                colSpan: 2,
            },
            {
                name: 'provinsi',
                label: 'Provinsi',
                placeholder: 'Masukkan Provinsi',
                defaultValue: dataKependudukan?.provinsi ?? '',
                type: 'combobox',
                endpoint: route('filter.provinsi').toString() ?? '',
                searchKey: 'q',
                delay: 300,
                required: true,
            },
            {
                name: 'kota',
                label: 'Kota',
                placeholder: 'Masukkan Kota',
                defaultValue: dataKependudukan?.kota ?? '',
                type: 'combobox',
                endpoint: route('filter.kabupaten').toString() ?? '',
                searchKey: 'q',
                delay: 300,
                required: true,
                dependsOn: 'provinsi',
                dependsKey: 'province_id',
            },
            {
                name: 'kecamatan',
                label: 'Kecamatan',
                placeholder: 'Masukkan Kecamatan',
                defaultValue: dataKependudukan?.kecamatan ?? '',
                type: 'combobox',
                endpoint: route('filter.kecamatan').toString() ?? '',
                searchKey: 'q',
                delay: 300,
                required: true,
                dependsOn: 'kota',
                dependsKey: 'regency_id',
            },
            {
                name: 'kelurahan',
                label: 'Kelurahan',
                placeholder: 'Masukkan Kelurahan',
                defaultValue: dataKependudukan?.kelurahan ?? '',
                type: 'combobox',
                endpoint: route('filter.kelurahan').toString() ?? '',
                searchKey: 'q',
                delay: 300,
                required: true,
                dependsOn: 'kecamatan',
                dependsKey: 'district_id',
            },
            {
                name: 'suku',
                label: 'Suku',
                placeholder: 'Masukkan suku',
                defaultValue: dataKependudukan?.suku ?? '',
                type: 'text',
                required: true,
                colSpan: 2,
            },
            {
                name: 'alamat',
                label: 'Alamat',
                placeholder: 'Masukkan alamat',
                defaultValue: dataKependudukan?.alamat ?? '',
                type: 'textarea',
                required: true,
                colSpan: 4,
            },
            {
                name: 'rt',
                label: 'RT',
                placeholder: 'Masukkan RT',
                defaultValue: dataKependudukan?.rt ?? '',
                type: 'text',
                required: true,
            },
            {
                name: 'rw',
                label: 'RW',
                placeholder: 'Masukkan RW',
                defaultValue: dataKependudukan?.rw ?? '',
                type: 'text',
                required: true,
            },
            {
                name: 'dusun',
                label: 'Dusun',
                placeholder: 'Masukkan Dusun',
                defaultValue: dataKependudukan?.dusun ?? '',
                type: 'combobox',
                options: [
                    { label: 'Dusun 1', value: '1' },
                    { label: 'Dusun 2', value: '2' },
                    { label: 'Dusun 3', value: '3' },
                ],
                required: true,
            },
            {
                name: 'kode_pos',
                label: 'Kode Pos',
                placeholder: 'Masukkan Kode Pos',
                defaultValue: dataKependudukan?.kode_pos ?? '',
                type: 'text',
                required: true,
            },
            {
                name: 'kode_wilayah',
                label: 'Kode Wilayah',
                placeholder: 'Masukkan Kode Wilayah',
                defaultValue: dataKependudukan?.kode_wilayah ?? '',
                type: 'combobox',
                options: [
                    { label: 'Kode 1', value: '1' },
                    { label: 'Kode 2', value: '2' },
                    { label: 'Kode 3', value: '3' },
                ],
                required: true,
            },
        ],
        [],
    );

    const handleSubmit = async (values: unknown) => {
        try {
            const submitData = {
                ...(values as Record<string, unknown>),
                biodata_id: formulir_pmb?.biodata_id,
            };

            await api.post(route('pmb.formulir-pmb.data-kependudukan.store', formulir_pmb?.id), submitData);

            toast.success('Data kependudukan berhasil disimpan');
        } catch (error) {
            toast.error('Gagal menyimpan data kependudukan');
            console.error('Error details:', error);
        }
    };

    return (
        <Fragment>
            <EditFormulirPmb />
            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Data Kependudukan</CardTitle>
                </CardHeader>
                <CardContent>
                    <InputGenerator
                        // key={pendaftarData?.noaplikan || 'empty'}
                        fields={kependudukanFields}
                        submitLabel="Simpan"
                        columns={4}
                        onSubmit={handleSubmit}
                    />
                </CardContent>
            </Card>
        </Fragment>
    );
};

export default DataKependudukan;

DataKependudukan.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
