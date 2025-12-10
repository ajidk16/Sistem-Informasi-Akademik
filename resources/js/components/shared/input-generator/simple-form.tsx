import React from 'react';
import { InputGenerator, FieldConfig } from '@/components/shared/input-generator';

const TestSimpleForm = () => {
    const fields: FieldConfig[] = [
        {
            name: 'nama',
            label: 'Nama',
            type: 'text',
            placeholder: 'Masukkan nama',
            required: true,
        },
        {
            name: 'sekolah',
            label: 'Sekolah',
            type: 'combobox',
            placeholder: 'Pilih sekolah',
            endpoint: '/api/v1/cari/sekolah',
            required: true,
        },
    ];

    const handleSubmit = async (values: Record<string, string | number>) => {
        console.log('Form values:', values);
        alert('Form submitted successfully!');
    };

    return (
        <div className="max-w-2xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-6">Test Simple Form</h1>
            <InputGenerator
                fields={fields}
                onSubmit={handleSubmit}
                submitLabel="Submit"
                columns={1}
            />
        </div>
    );
};

export default TestSimpleForm;
