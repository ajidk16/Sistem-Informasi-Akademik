import { Field } from '@/components/shared/field';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Errors } from '@/types/prodi/kegiatan-akademik/kegiatan';
import { useForm, usePage } from '@inertiajs/react';
import { TypeData } from '../edit';

const BobotPenilaian = () => {
    const { detail_jadwal_kuliah } = usePage<TypeData>().props;
    const {
        data,
        setData,
        put,
        errors: _errors,
    } = useForm({
        presensi: detail_jadwal_kuliah.presensi ?? 0,
        tugas_mandiri: detail_jadwal_kuliah.tugas_mandiri ?? 0,
        tugas1: detail_jadwal_kuliah.tugas1 ?? 0,
        tugas2: detail_jadwal_kuliah.tugas2 ?? 0,
        tugas3: detail_jadwal_kuliah.tugas3 ?? 0,
        tugas4: detail_jadwal_kuliah.tugas4 ?? 0,
        tugas5: detail_jadwal_kuliah.tugas5 ?? 0,
        uts: detail_jadwal_kuliah.uts ?? 0,
        uas: detail_jadwal_kuliah.uas ?? 0,
    });

    const errors = _errors as Errors;

    const bagiTugasMandiri = data.tugas_mandiri / 3;

    const totalMandiri = Number(data.presensi) + Number(data.tugas_mandiri) + Number(data.tugas4) + Number(data.tugas5) + Number(data.uts) + Number(data.uas);
    const totalTugas = Number(data.presensi) + Number(data.tugas1) + Number(data.tugas2) + Number(data.tugas3) + Number(data.tugas4) + Number(data.tugas5) + Number(data.uts) + Number(data.uas);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        data.tugas1 = data.tugas_mandiri > 1 ? Math.ceil(bagiTugasMandiri) : data.tugas1;
        data.tugas2 = data.tugas_mandiri > 1 ? Math.ceil(bagiTugasMandiri) : data.tugas2;
        data.tugas3 = data.tugas_mandiri > 1 ? Math.ceil(bagiTugasMandiri) : data.tugas3;

        put(route('prodi.penilaian.update-bobot', detail_jadwal_kuliah.uuid));
    };

    return (
        <Card className="my-4">
            <CardHeader>
                <CardTitle>Nilai Mahasiswa</CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                        <Field
                            label="Presensi"
                            name="presensi"
                            type="number"
                            value={data.presensi}
                            setValue={(value) => setData('presensi', typeof value === 'number' ? value : 0)}
                            error={errors.presensi}
                        />
                        <div className="col-span-2 grid grid-cols-4 gap-4">
                            <div className="col-span-2">
                                <Field
                                    label="Tugas Mandiri"
                                    name="tugas_mandiri"
                                    type="number"
                                    value={data.tugas_mandiri}
                                    setValue={(value) => setData('tugas_mandiri', typeof value === 'number' ? value : 0)}
                                    error={errors.tugas_mandiri}
                                />
                            </div>
                            <div className="col-span-2 grid grid-cols-3 gap-4">
                                <Field
                                    label="Tugas 1"
                                    name="tugas1"
                                    type="number"
                                    value={data.tugas_mandiri > 1 ? Number(Math.ceil(bagiTugasMandiri)) : data.tugas1}
                                    setValue={(value) => setData('tugas1', typeof value === 'number' ? value : 0)}
                                    error={errors.tugas1}
                                    disabled={data.tugas_mandiri > 1}
                                />
                                <Field
                                    label="Tugas 2"
                                    name="tugas2"
                                    type="number"
                                    value={data.tugas_mandiri > 1 ? Number(Math.ceil(bagiTugasMandiri)) : data.tugas2}
                                    setValue={(value) => setData('tugas2', typeof value === 'number' ? value : 0)}
                                    error={errors.tugas2}
                                    disabled={data.tugas_mandiri > 1}
                                />
                                <Field
                                    label="Tugas 3"
                                    name="tugas3"
                                    type="number"
                                    value={data.tugas_mandiri > 1 ? Number(Math.ceil(bagiTugasMandiri)) : data.tugas3}
                                    setValue={(value) => setData('tugas3', typeof value === 'number' ? value : 0)}
                                    error={errors.tugas3}
                                    disabled={data.tugas_mandiri > 1}
                                />
                            </div>
                        </div>
                        <div className="col-span-2 grid grid-cols-4 gap-4">
                            <Field
                                label="presentasi"
                                name="tugas4"
                                type="number"
                                value={data.tugas4}
                                setValue={(value) => setData('tugas4', typeof value === 'number' ? value : 0)}
                                error={errors.tugas4}
                            />
                            <Field
                                label="lab"
                                name="tugas5"
                                type="number"
                                value={data.tugas5}
                                setValue={(value) => setData('tugas5', typeof value === 'number' ? value : 0)}
                                error={errors.tugas5}
                            />
                            <Field
                                label="UTS"
                                name="uts"
                                type="number"
                                value={data.uts}
                                setValue={(value) => setData('uts', typeof value === 'number' ? value : 0)}
                                error={errors.uts}
                            />
                            <Field
                                label="UAS"
                                name="uas"
                                type="number"
                                value={data.uas}
                                setValue={(value) => setData('uas', typeof value === 'number' ? value : 0)}
                                error={errors.uas}
                            />
                        </div>
                        <Field
                            label="Total"
                            name="totalMandiri"
                            value={data.tugas_mandiri > 1 ? totalMandiri.toString() : totalTugas.toString()}
                            setValue={() => console.log('Total tidak bisa diubah')}
                            error={errors.total}
                            disabled={true}
                        />
                    </div>
                    <div>
                        <Button>Simpan Perubahan</Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
};

export default BobotPenilaian;
