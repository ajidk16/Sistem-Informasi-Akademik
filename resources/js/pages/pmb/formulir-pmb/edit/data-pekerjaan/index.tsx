import { FieldConfig, InputGenerator } from '@/components/shared/input-generator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import api from '@/lib/clients/api';
import { FormulirPmb } from '@/types/kapmb/setup-pmb/formulir-pmb';
import { BiodataPekerjaan } from '@/types/mahasiswa/biodata';
import { Fragment, useMemo } from 'react';
import { toast } from 'sonner';
import EditFormulirPmb from '..';

type DataPekerjaanProps = {
    dataPekerjaan: BiodataPekerjaan;
    formulir_pmb: FormulirPmb;
};

const DataPekerjaan = ({ dataPekerjaan, formulir_pmb }: DataPekerjaanProps) => {
    const orangTuaFields: FieldConfig[] = useMemo(
        () => [
            {
                name: 'nama_perusahaan',
                label: 'Nama Perusahaan',
                type: 'text',
                required: true,
                placeholder: 'Masukkan nama perusahaan',
                defaultValue: dataPekerjaan?.nama_perusahaan ?? '',
            },
            {
                name: 'alamat_perusahaan',
                label: 'Alamat Perusahaan',
                type: 'text',
                required: true,
                placeholder: 'Masukkan alamat',
                defaultValue: dataPekerjaan?.alamat_perusahaan ?? '',
            },
            {
                name: 'telepon_perusahaan',
                label: 'Telepon Perusahaan',
                type: 'text',
                required: true,
                placeholder: 'Masukkan telepon perusahaan',
                defaultValue: dataPekerjaan?.telepon_perusahaan ?? '',
            },
            {
                name: 'jabatan',
                label: 'Jabatan',
                type: 'text',
                required: true,
                placeholder: 'Masukkan jabatan',
                defaultValue: dataPekerjaan?.jabatan ?? '',
            },
        ],
        [dataPekerjaan],
    );

    const handleSubmit = async (values: unknown) => {
        const submitData = {
            ...(values as Record<string, unknown>),
            biodata_id: formulir_pmb?.biodata?.id,
        };

        try {
            await api.post(route('pmb.formulir-pmb.data-pekerjaan.store', formulir_pmb?.id), submitData);
            toast.success('Data pekerjaan berhasil disimpan');
        } catch (error) {
            toast.error('Gagal menyimpan data pekerjaan');
            console.error('Error details:', error);
        }
    };

    return (
        <Fragment>
            <EditFormulirPmb />
            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Data Pekerjaan</CardTitle>
                </CardHeader>
                <CardContent>
                    <InputGenerator
                        // key={pendaftarData?.noaplikan || 'empty'}
                        fields={orangTuaFields}
                        submitLabel="Simpan"
                        columns={2}
                        onSubmit={handleSubmit}
                    />
                </CardContent>
            </Card>
        </Fragment>
    );
};

export default DataPekerjaan;

DataPekerjaan.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
