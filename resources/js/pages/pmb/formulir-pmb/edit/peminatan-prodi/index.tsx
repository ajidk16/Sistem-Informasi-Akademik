import { FieldConfig, InputGenerator } from '@/components/shared/input-generator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import api from '@/lib/clients/api';
import { FormulirPmb } from '@/types/kapmb/setup-pmb/formulir-pmb';
import { Fragment, useMemo } from 'react';
import { toast } from 'sonner';
import EditFormulirPmb from '..';

type formulirPmbProps = {
    formulir_pmb: FormulirPmb;
};

const PeminatanProdi = ({ formulir_pmb }: formulirPmbProps) => {
    const productFields: FieldConfig[] = useMemo(
        () => [
            {
                name: 'formulir_pendaftaran',
                label: 'Formulir Pendaftaran',
                type: 'text',
                defaultValue: formulir_pmb?.nama ?? '',
                disabled: true,
                colSpan: 2,
            },
            {
                name: 'program_id',
                label: 'Program',
                type: 'combobox',
                placeholder: 'Masukkan program',
                defaultValue: formulir_pmb?.program_id?.toString() ?? '',
                endpoint: route('filter.program').toString(),
                searchKey: 'q',
                delay: 300,
                required: true,
            },
            {
                name: 'prodi_id',
                label: 'Program Studi',
                type: 'combobox',
                placeholder: 'Masukkan program studi',
                defaultValue: formulir_pmb?.prodi_id?.toString() ?? '',
                endpoint: route('filter.prodi').toString(),
                searchKey: 'q',
                delay: 300,
            },
            {
                name: 'kelompok_id',
                label: 'Kelompok Mahasiswa',
                placeholder: 'Pilih kelompok mahasiswa',
                defaultValue: formulir_pmb?.kelompok_id?.toString() ?? '',
                type: 'combobox',
                required: true,
                endpoint: route('filter.kelompok').toString(),
                searchKey: 'q',
                delay: 300,
            },
            {
                name: 'kampus_id',
                label: 'Lokasi Kampus',
                placeholder: 'Pilih lokasi kampus',
                defaultValue: formulir_pmb?.kampus_id?.toString() ?? '',
                type: 'combobox',
                endpoint: route('filter.kampus').toString(),
                searchKey: 'q',
                delay: 300,
                required: true,
            },
        ],
        [formulir_pmb],
    );

    const handleSubmit = async (values: unknown) => {
        console.log('Form submitted:', values);

        try {
            const submitData = {
                ...(values as Record<string, unknown>),
                noaplikan: formulir_pmb?.noaplikan,
            };
            
            await api.post(route('pmb.formulir-pmb.peminatan-prodi.store', formulir_pmb?.id), submitData);

            toast.success('Peminatan prodi berhasil disimpan');
        } catch (error) {
            toast.error('Terjadi kesalahan saat menyimpan peminatan prodi');
            console.error('Error details:', error);
        }
    };

    return (
        <Fragment>
            <EditFormulirPmb />
            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Peminatan Prodi</CardTitle>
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

export default PeminatanProdi;

PeminatanProdi.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
