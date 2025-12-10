import { InputGenerator } from '@/components/shared/input-generator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import api from '@/lib/clients/api';
import { FormulirPmb } from '@/types/kapmb/setup-pmb/formulir-pmb';
import { Fragment } from 'react';
import { toast } from 'sonner';
import EditFormulirPmb from '..';
import { orangTuaFields } from './data/orang-tua-fields';

type DataOrangTuaProps = {
    formulir_pmb: FormulirPmb;
};

const DataOrangTua = ({ formulir_pmb }: DataOrangTuaProps) => {
    const handleSubmit = async (values: unknown) => {
        try {
            const submitData = {
                ...(values as Record<string, unknown>),
                biodata_id: formulir_pmb?.id,
            };
            await api.post(route('pmb.formulir-pmb.data-orang-tua.store', formulir_pmb?.id), submitData);
            toast.success('Data orang tua berhasil disimpan');
        } catch (error) {
            toast.error('Gagal menyimpan data orang tua');
            console.error(error);
        }
    };

    return (
        <Fragment>
            <EditFormulirPmb />
            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Data Orang Tua</CardTitle>
                </CardHeader>
                <CardContent>
                    <InputGenerator
                        // key={pendaftarData?.noaplikan || 'empty'}
                        fields={orangTuaFields()}
                        submitLabel="Simpan"
                        columns={2}
                        onSubmit={handleSubmit}
                    />
                </CardContent>
            </Card>
        </Fragment>
    );
};

export default DataOrangTua;

DataOrangTua.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
