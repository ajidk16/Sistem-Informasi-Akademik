import React from 'react';
import { InputGenerator, FieldConfig } from '@/components/shared/input-generator';

const TestDependencyForm = () => {
    const fields: FieldConfig[] = [
        {
            name: 'provinsi',
            label: 'Provinsi',
            type: 'combobox',
            placeholder: 'Pilih Provinsi',
            endpoint: '/api/v1/cari/provinsi',
            required: true,
        },
        {
            name: 'kabupaten',
            label: 'Kabupaten/Kota',
            type: 'combobox',
            placeholder: 'Pilih Kabupaten/Kota',
            endpoint: '/api/v1/cari/kabupaten',
            dependsOn: 'provinsi',
            dependsKey: 'province_id',
            required: true,
        },
    ];

    const handleSubmit = async (values: Record<string, string | number>) => {
        console.log('Form values:', values);
        alert(`Provinsi: ${values.provinsi}, Kabupaten: ${values.kabupaten}`);
    };

    return (
        <div className="max-w-2xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-6">Test Dependency Form</h1>
            <p className="text-gray-600 mb-6">
                Pilih provinsi terlebih dahulu, kemudian kabupaten akan aktif.
            </p>
            <InputGenerator
                fields={fields}
                onSubmit={handleSubmit}
                submitLabel="Submit"
                columns={1}
            />
        </div>
    );
};

export default TestDependencyForm;
