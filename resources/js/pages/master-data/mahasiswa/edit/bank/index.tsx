import { Field } from '@/components/shared/field';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { BiodataRekening, Mahasiswa } from '@/types/mahasiswa/mahasiswa';
import { Errors } from '@/types/prodi/kegiatan-akademik/kegiatan';
import { useForm, usePage } from '@inertiajs/react';
import React from 'react';
import Edit from '..';

const Index = () => {
    const { mahasiswa, bank } = usePage<{ mahasiswa: Mahasiswa; bank: BiodataRekening }>().props;
    const {
        data,
        setData,
        post,
        errors: _errors,
    } = useForm({
        bank: bank?.bank ?? '',
        nama_rekening: bank?.nama_rekening ?? '',
        nomor_rekening: bank?.nomor_rekening ?? '',
    });

    const errors = _errors as Errors;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        post(route('master-data.mahasiswa.bank.update', { id: mahasiswa?.pmb_id }));
    };

    return (
        <div>
            <Edit />

            <Card className="m-4">
                <CardContent className="space-y-6">
                    <form onSubmit={handleSubmit}>
                        <div className="space-y-6">
                            <div className="space-y-4">
                                {/* <ToggleField
                                label="Autodebet"
                                name="autodebet"
                                checked={data.autodebet}
                                onChange={(value) => setData('autodebet', value)}
                            /> */}

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                    <Field
                                        label="Bank"
                                        placeholder="Pilih nama bank"
                                        value={data.bank}
                                        setValue={(value) => setData('bank', value)}
                                        error={errors.bank}
                                    />
                                    <Field
                                        label="Nama Rekening"
                                        placeholder="Masukkan nama rekening"
                                        value={data.nama_rekening}
                                        setValue={(value) => setData('nama_rekening', value)}
                                        error={errors.nama_rekening}
                                    />

                                    <Field
                                        label="Nomor Rekening"
                                        placeholder="Masukkan nomor rekening"
                                        value={data.nomor_rekening}
                                        setValue={(value) => setData('nomor_rekening', value)}
                                        error={errors.nomor_rekening}
                                    />
                                </div>

                                <div className="flex gap-2 pt-4">
                                    <Button type="submit" variant="default" size="sm">
                                        Simpan
                                    </Button>
                                    <Button type="reset" variant="outline" size="sm">
                                        Reset
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
