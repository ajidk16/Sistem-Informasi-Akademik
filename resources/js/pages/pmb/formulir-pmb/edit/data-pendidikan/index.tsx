import { InputGenerator } from '@/components/shared/input-generator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import api from '@/lib/clients/api';
import { FormulirPmb } from '@/types/kapmb/setup-pmb/formulir-pmb';
import React, { Fragment } from 'react';
import { toast } from 'sonner';
import EditFormulirPmb from '..';
import { pendidikan } from './data/pendidikan';
import { pendidikanPT } from './data/pendidikan-pt';

type DataPendidikanProps = {
    formulir_pmb: FormulirPmb;
};

const DataPendidikan = ({ formulir_pmb }: DataPendidikanProps) => {
    const handleSubmit = async (values: unknown) => {
        console.log(values);
        try {
            const submitData = {
                ...(values as Record<string, unknown>),
                biodata_id: formulir_pmb?.biodata_id,
            };

            await api.post(route('pmb.formulir-pmb.data-pendidikan.store', formulir_pmb?.id), submitData);

            toast.success('Data pendidikan berhasil disimpan');
        } catch (error) {
            toast.error('Terjadi kesalahan saat menyimpan data pendidikan');
            console.error('Error details:', error);
        }
    };

    const handleSubmitPendidikanPT = async (values: unknown) => {
        console.log(values);
        toast.success('Data pendidikan perguruan tinggi berhasil disimpan');
    };

    return (
        <Fragment>
            <EditFormulirPmb />
            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Data Pendidikan SMA/SMU/SMK</CardTitle>
                </CardHeader>
                <CardContent>
                    <InputGenerator fields={pendidikan()} submitLabel="Simpan" columns={2} onSubmit={handleSubmit} />
                </CardContent>
            </Card>
            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Data Pendidikan Perguruan Tinggi (Jika Pindahan)</CardTitle>
                </CardHeader>
                <CardContent>
                    <InputGenerator fields={pendidikanPT()} submitLabel="Simpan" columns={2} onSubmit={handleSubmitPendidikanPT} />
                </CardContent>
            </Card>
        </Fragment>
    );
};

export default DataPendidikan;

DataPendidikan.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
