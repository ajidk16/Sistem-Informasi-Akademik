/* eslint-disable @typescript-eslint/no-explicit-any */
import { FieldConfig, InputGenerator } from '@/components/shared/input-generator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { FormulirPmb } from '@/types/kapmb/setup-pmb/formulir-pmb';
import { Fragment, useMemo } from 'react';
import { toast } from 'sonner';
import EditFormulirPmb from '..';
import api from '@/lib/clients/api';

type DataPendaftarProps = {
    formulir_pmb: FormulirPmb;
};

const DataPendaftar = ({ formulir_pmb }: DataPendaftarProps) => {
    const productFields: FieldConfig[] = useMemo(
        () => [
            {
                name: 'noaplikan',
                label: 'No. Aplikan',
                type: 'text',
                disabled: true,
                placeholder: 'Masukkan no. aplikan',
                defaultValue: formulir_pmb?.noaplikan ?? '',
            },
            {
                name: 'nopmb',
                label: 'Reservasi No. Pendaftaran (PMBID)',
                placeholder: 'Masukkan no. pendaftaran',
                type: 'text',
                disabled: true,
                defaultValue: formulir_pmb?.nopmb ?? '',
            },
            {
                name: 'jenis_pendaftar_id',
                label: 'Jenis Pendaftar (St. Awal Cama)',
                placeholder: 'Pilih jenis pendaftar',
                type: 'combobox',
                endpoint: route('filter.status-awal').toString(),
                searchKey: 'q',
                delay: 300,
                required: true,
                defaultValue: formulir_pmb?.jenis_pendaftar_id?.toString() ?? '',
            },
            {
                name: 'sumber_biaya_studi_id',
                label: 'Sumber Biaya Studi',
                placeholder: 'Pilih sumber biaya studi',
                type: 'combobox',
                endpoint: route('filter.biaya-studi').toString(),
                searchKey: 'q',
                delay: 300,
                required: true,
                defaultValue: formulir_pmb?.sumber_biaya_studi_id?.toString() ?? '',
            },
            {
                name: 'jenis_pembiayaan_id',
                label: 'Jenis Pembiayaan',
                placeholder: 'Pilih jenis pembiayaan',
                type: 'combobox',
                endpoint: route('filter.jenis-biaya').toString(),
                searchKey: 'q',
                delay: 300,
                required: true,
                defaultValue: formulir_pmb?.jenis_pembiayaan_id?.toString() ?? '',
            },
            {
                name: 'jalur_masuk_id',
                label: 'Jalur Masuk',
                placeholder: 'Pilih jalur masuk',
                type: 'combobox',
                endpoint: route('filter.jalur-masuk').toString(),
                searchKey: 'q',
                delay: 300,
                required: true,
                defaultValue: formulir_pmb?.jalur_masuk_id?.toString() ?? '',
            },
            {
                name: 'pendidikan_terakhir_id',
                label: 'Pendidikan Terakhir',
                placeholder: 'Pilih pendidikan terakhir',
                type: 'combobox',
                endpoint: route('filter.pendidikan-terakhir').toString(),
                searchKey: 'q',
                delay: 300,
                required: true,
                colSpan: 2,
                defaultValue: formulir_pmb?.pendidikan_terakhir_id?.toString() ?? '',
            },
        ],
        [formulir_pmb],
    );

    const handleSubmit = async (values: any) => {
        console.log('Submitted values:', values);

        try {
            await api.post(route('pmb.formulir-pmb.data-pendaftar.store', formulir_pmb?.id), values);

            toast.success('Data pendaftar berhasil disimpan');
        } catch (error) {
            // Show error toast notification
            toast.error('Terjadi kesalahan saat menyimpan data pendaftar');
            console.error('Error saving data:', error);
        }
    };

    return (
        <Fragment>
            <EditFormulirPmb />
            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Data Pendaftar</CardTitle>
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

export default DataPendaftar;

DataPendaftar.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
