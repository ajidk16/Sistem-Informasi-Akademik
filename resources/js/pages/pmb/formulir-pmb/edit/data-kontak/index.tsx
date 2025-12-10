import { FieldConfig, InputGenerator } from '@/components/shared/input-generator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { Fragment, useMemo } from 'react';
import EditFormulirPmb from '..';

const DataKontak = () => {
    const kontakFields: FieldConfig[] = useMemo(
        () => [
            {
                name: 'email',
                label: 'Email',
                type: 'email',
                required: true,
                placeholder: 'Masukkan email',
            },
            {
                name: 'handphone',
                label: 'No. Handphone',
                type: 'text',
                required: true,
                placeholder: 'Masukkan no. Handphone',
            },
            {
                name: 'telepon',
                label: 'No. Telepon',
                type: 'text',
                required: true,
                placeholder: 'Masukkan no. Telepon',
            },
            {
                name: 'watsapp',
                label: 'No. WhatsApp',
                type: 'text',
                required: true,
                placeholder: 'Masukkan no. WhatsApp',
            },
        ],
        [],
    );

    return (
        <Fragment>
            <EditFormulirPmb />
            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Data Kontak</CardTitle>
                </CardHeader>
                <CardContent>
                    <InputGenerator
                        // key={pendaftarData?.noaplikan || 'empty'}
                        fields={kontakFields}
                        submitLabel="Simpan"
                        columns={2}
                        // onSubmit={handleSubmit}
                    />
                </CardContent>
            </Card>
        </Fragment>
    );
};

export default DataKontak;

DataKontak.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
