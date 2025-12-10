import { FieldConfig, InputGenerator } from '@/components/shared/input-generator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import api from '@/lib/clients/api';
import { FormulirPmb } from '@/types/kapmb/setup-pmb/formulir-pmb';
import { BiodataMenetap } from '@/types/mahasiswa/biodata';
import { Fragment, useMemo } from 'react';
import { toast } from 'sonner';
import EditFormulirPmb from '..';

type DataMenetapProps = {
    dataMenetap: BiodataMenetap | null;
    formulir_pmb: FormulirPmb;
};

const DataMenetap = ({ dataMenetap, formulir_pmb }: DataMenetapProps) => {
    console.log('data menetap:', dataMenetap);

    // definisi fields
    const productFields: FieldConfig[] = useMemo(
        () => [
            {
                name: 'jenis_tempat_tinggal_id',
                label: 'Jenis Tempat Tinggal',
                type: 'combobox',
                required: true,
                placeholder: 'Pilih jenis tempat tinggal',
                defaultValue: dataMenetap?.jenis_tempat_tinggal_id ?? '',
                endpoint: route('filter.tempat-tinggal').toString(),
                searchKey: 'q',
                delay: 300,
            },
            {
                name: 'alat_transportasi_id',
                label: 'Alat Transportasi',
                placeholder: 'Pilih alat transportasi',
                defaultValue: dataMenetap?.alat_transportasi_id ?? '',
                type: 'combobox',
                required: true,
                endpoint: route('filter.transportasi').toString(),
                searchKey: 'q',
                delay: 300,
            },
            {
                name: 'nomor_kendaraan',
                label: 'No. Kendaraan',
                placeholder: 'Masukkan no. kendaraan',
                defaultValue: dataMenetap?.nomor_kendaraan ?? '',
                type: 'text',
                required: false,
            },
            {
                name: 'jarak_kampus',
                label: 'Jarak Dari Kampus (KM)',
                placeholder: 'Masukkan jarak kampus',
                defaultValue: dataMenetap?.jarak_dari_kampus ?? '',
                type: 'text',
                required: false,
            },
            {
                name: 'alamat',
                label: 'Alamat Lengkap',
                placeholder: 'Masukkan alamat menetap',
                defaultValue: dataMenetap?.alamat ?? '',
                type: 'textarea',
                required: true,
                colSpan: 2,
            },
            {
                name: 'rt',
                label: 'RT',
                placeholder: 'Masukkan RT',
                defaultValue: dataMenetap?.rt ?? '',
                type: 'text',
                required: true,
            },
            {
                name: 'rw',
                label: 'RW',
                placeholder: 'Masukkan RW',
                defaultValue: dataMenetap?.rw ?? '',
                type: 'text',
                required: true,
            },
        ],
        [dataMenetap],
    );

    const handleSubmit = async (values: unknown) => {
        console.log(values);
        // tambahkan noaplikan ke values
        const submitData = {
            ...(values as Record<string, unknown>),
            biodata_id: formulir_pmb?.biodata_id,
        };

        try {
            await api.post(route('pmb.formulir-pmb.data-menetap.store', formulir_pmb?.id), submitData);
            toast.success('Data menetap berhasil disimpan');
        } catch (error) {
            toast.error('Gagal menyimpan data menetap');
            console.error('Error details:', error);
        }
    };

    return (
        <Fragment>
            <EditFormulirPmb />
            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Data Menetap</CardTitle>
                </CardHeader>
                <CardContent>
                    <InputGenerator
                        // key={pendaftarData?.noaplikan || 'empty'}
                        fields={productFields}
                        submitLabel="Simpan"
                        columns={2}
                        onSubmit={handleSubmit}
                    />
                </CardContent>
            </Card>
        </Fragment>
    );
};

export default DataMenetap;

DataMenetap.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
