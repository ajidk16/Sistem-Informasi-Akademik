import { DateRangeField } from '@/components/shared/date-range-field';
import { Field } from '@/components/shared/field';
import { Section } from '@/components/shared/section';
import { SingleDateField } from '@/components/shared/single-date-field';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { PageProps } from '@/types';
import { FormDataGelombang, GelombangPmbDto } from '@/types/kapmb/gelombang';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { AlertCircle, ArrowLeft, Save } from 'lucide-react';
import React from 'react';
import SetupPmbTabs from '../tabs';

interface EditProps extends PageProps {
    title: string;
    description: string;
    gelombang: GelombangPmbDto;
}

// Generate year options dynamically
export const generateYearOptions = () => {
    const currentYear = new Date().getFullYear();
    const startYear = currentYear - 10;
    const endYear = currentYear + 10;
    const years = [];

    for (let year = startYear; year <= endYear; year++) {
        years.push(year);
    }
    return years;
};

type Errors = Record<string, string>;

const Edit = () => {
    const { gelombang } = usePage<EditProps>().props;

    // Helper function to format date for DateRangePicker
    const formatDateRange = (startDate: string, endDate: string) => {
        return {
            from: startDate ?? '',
            to: endDate ?? '',
        };
    };

    const formatSingleDate = (dateString: string) => {
        return dateString ?? '';
    };

    const {
        data,
        setData,
        put,
        processing,
        errors: _errors,
    } = useForm<FormDataGelombang>({
        kode: gelombang.kode ?? '',
        nama: gelombang.nama ?? '',
        urutan: gelombang.urutan ?? 1,
        format_no_sk: gelombang.format_no_sk ?? '',
        format_no_aplikan: gelombang.format_no_aplikan ?? '',
        digit_no_aplikan: gelombang.digit_no_aplikan ?? 0,
        format_no_pendaftaran: gelombang.format_no_pendaftaran ?? '',
        digit_no_pendaftaran: gelombang.digit_no_pendaftaran ?? 0,
        materi_sk: gelombang.materi_sk ?? '',
        tgl_pmb: formatDateRange(gelombang.tgl_pmb_from, gelombang.tgl_pmb_to) ?? { from: '', to: '' },
        tgl_usm: formatDateRange(gelombang.tgl_usm_from, gelombang.tgl_usm_to) ?? { from: '', to: '' },
        tgl_registrasi: formatDateRange(gelombang.tgl_registrasi_from, gelombang.tgl_registrasi_to) ?? { from: '', to: '' },
        tgl_pembayaran: formatDateRange(gelombang.tgl_pembayaran_from, gelombang.tgl_pembayaran_to) ?? { from: '', to: '' },
        query_script: gelombang.query_script ?? '',
        tgl_pra_pkk: formatSingleDate(gelombang.tgl_pra_pkk),
        tgl_krs: formatSingleDate(gelombang.tgl_krs),
        tgl_bimbingan_akademik: formatSingleDate(gelombang.tgl_bimbingan_akademik),
        tgl_perkuliahan: formatSingleDate(gelombang.tgl_perkuliahan),
        tahun: parseInt(gelombang.tahun) ?? new Date().getFullYear(),
        status: gelombang.status ?? false,
    });

    const errors = _errors as Errors;

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        put(route('kapmb.setup-pmb.gelombang.update', gelombang.id), {
            onSuccess: () => {
                router.get(route('kapmb.setup-pmb.gelombang.index'));
            },
            onError: (errors) => {
                console.error('Validation errors:', errors);
            },
        });
    };

    const goBack = () => {
        router.get(route('kapmb.setup-pmb.gelombang.index'));
    };

    return (
        <AppLayout>
            <>
                <Head title="Tambah Gelombang PMB" />
                <div className="space-y-6 bg-background p-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="text-2xl font-bold">Tambah Gelombang PMB</h2>
                            <p className="text-sm text-muted-foreground">Tambah pengaturan gelombang PMB.</p>
                        </div>
                        <Button variant="outline" onClick={goBack}>
                            <ArrowLeft size={16} /> Kembali
                        </Button>
                    </div>

                    <SetupPmbTabs />

                    <form onSubmit={submit} className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Informasi Dasar</CardTitle>
                                <CardDescription>Semua field bertanda * wajib diisi.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="grid gap-6 md:grid-cols-2">
                                    <Field
                                        name="kode"
                                        label="Kode Gelombang"
                                        maxLength={10}
                                        placeholder="G1"
                                        value={data.kode}
                                        setValue={(value) => setData('kode', value)}
                                        error={errors.kode}
                                    />
                                    <Field
                                        name="nama"
                                        label="Nama Gelombang"
                                        placeholder="Gelombang 1"
                                        value={data.nama}
                                        setValue={(value) => setData('nama', value)}
                                        error={errors.nama}
                                    />

                                    <div>
                                        <Label>Tahun Akademik *</Label>
                                        <Select value={String(data.tahun)} onValueChange={(v) => setData('tahun', +v)}>
                                            <SelectTrigger className={errors.tahun ? 'border-destructive' : ''}>
                                                <SelectValue placeholder="Pilih tahun" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {generateYearOptions().map((y) => (
                                                    <SelectItem key={y} value={String(y)}>
                                                        {y}/{y + 1}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        {errors.tahun && (
                                            <Alert variant="destructive" className="mt-2 py-2">
                                                <AlertCircle className="h-4 w-4" />
                                                <AlertDescription>{errors.tahun}</AlertDescription>
                                            </Alert>
                                        )}
                                    </div>

                                    <Field
                                        name="urutan"
                                        label="Urutan Gelombang"
                                        type="number"
                                        min={1}
                                        max={99}
                                        value={data.urutan}
                                        setValue={(value) => setData('urutan', typeof value === 'number' ? value : 0)}
                                        error={errors.urutan}
                                    />
                                    <Field
                                        name="format_no_sk"
                                        label="Format No. SK"
                                        placeholder="SK/PMB/{tahun}/G{urutan}"
                                        value={data.format_no_sk}
                                        setValue={(value) => setData('format_no_sk', value)}
                                        error={errors.format_no_sk}
                                    />
                                    <Field
                                        name="format_no_aplikan"
                                        label="Format No. Aplikan"
                                        placeholder="APL{tahun}G{urutan}"
                                        value={data.format_no_aplikan}
                                        setValue={(value) => setData('format_no_aplikan', value)}
                                        error={errors.format_no_aplikan}
                                    />
                                    <Field
                                        name="digit_no_aplikan"
                                        label="Digit No. Aplikan"
                                        type="number"
                                        min={1}
                                        max={10}
                                        value={data.digit_no_aplikan}
                                        setValue={(value) => setData('digit_no_aplikan', typeof value === 'number' ? value : 0)}
                                        error={errors.digit_no_aplikan}
                                    />
                                    <Field
                                        name="format_no_pendaftaran"
                                        label="Format No. Pendaftaran"
                                        placeholder="PMB{tahun}G{urutan}"
                                        value={data.format_no_pendaftaran}
                                        setValue={(value) => setData('format_no_pendaftaran', value)}
                                        error={errors.format_no_pendaftaran}
                                    />
                                    <Field
                                        name="digit_no_pendaftaran"
                                        label="Digit No. Pendaftaran"
                                        type="number"
                                        min={1}
                                        max={10}
                                        value={data.digit_no_pendaftaran}
                                        setValue={(value) => setData('digit_no_pendaftaran', typeof value === 'number' ? value : 0)}
                                        error={errors.digit_no_pendaftaran}
                                    />
                                </div>

                                <Section title="Jadwal Kegiatan PMB">
                                    <div className="grid gap-6 md:grid-cols-2">
                                        <DateRangeField
                                            name="tgl_pmb"
                                            label="Periode PMB"
                                            value={data.tgl_pmb}
                                            setValue={setData}
                                            error={errors['tgl_pmb.from']}
                                        />
                                        <DateRangeField
                                            name="tgl_usm"
                                            label="Periode USM"
                                            value={data.tgl_usm}
                                            setValue={setData}
                                            error={errors['tgl_usm.from']}
                                        />
                                        <DateRangeField
                                            name="tgl_registrasi"
                                            label="Periode Registrasi Ulang"
                                            value={data.tgl_registrasi}
                                            setValue={setData}
                                            error={errors['tgl_registrasi.from']}
                                        />
                                        <DateRangeField
                                            name="tgl_pembayaran"
                                            label="Periode Wawancara"
                                            value={data.tgl_pembayaran}
                                            setValue={setData}
                                            error={errors['tgl_pembayaran.from']}
                                        />
                                    </div>
                                </Section>

                                <Section title="Jadwal Kegiatan Akademik">
                                    <div className="grid gap-6 md:grid-cols-2">
                                        <SingleDateField
                                            name="tgl_pra_pkk"
                                            label="Tanggal Pra PKK"
                                            value={data.tgl_pra_pkk}
                                            setValue={(value) => setData('tgl_pra_pkk', value)}
                                            error={errors.tgl_pra_pkk}
                                        />
                                        <SingleDateField
                                            name="tgl_bimbingan_akademik"
                                            label="Tanggal Bimbingan Akademik"
                                            value={data.tgl_bimbingan_akademik}
                                            setValue={(value) => setData('tgl_bimbingan_akademik', value)}
                                            error={errors.tgl_bimbingan_akademik}
                                        />
                                        <SingleDateField
                                            name="tgl_krs"
                                            label="Tanggal KRS"
                                            value={data.tgl_krs}
                                            setValue={(value) => setData('tgl_krs', value)}
                                            error={errors.tgl_krs}
                                        />
                                        <SingleDateField
                                            name="tgl_perkuliahan"
                                            label="Tanggal Mulai Perkuliahan"
                                            value={data.tgl_perkuliahan}
                                            setValue={(value) => setData('tgl_perkuliahan', value)}
                                            error={errors.tgl_perkuliahan}
                                        />
                                    </div>
                                </Section>

                                <Section title="Pengaturan Tambahan">
                                    <Textarea
                                        value={data.materi_sk}
                                        onChange={(e) => setData('materi_sk', e.target.value)}
                                        rows={4}
                                        placeholder="Materi/isi SK"
                                    />
                                    {errors.materi_sk && (
                                        <Alert variant="destructive" className="py-2">
                                            <AlertCircle className="h-4 w-4" />
                                            <AlertDescription>{errors.materi_sk}</AlertDescription>
                                        </Alert>
                                    )}

                                    <br />
                                    <Textarea
                                        value={data.query_script}
                                        onChange={(e) => setData('query_script', e.target.value)}
                                        rows={3}
                                        placeholder="Query SQL (opsional)"
                                    />
                                    {errors.query_script && (
                                        <Alert variant="destructive" className="py-2">
                                            <AlertCircle className="h-4 w-4" />
                                            <AlertDescription>{errors.query_script}</AlertDescription>
                                        </Alert>
                                    )}

                                    <div className="mt-4 flex items-center gap-3">
                                        <Switch id="status-main" checked={data.status} onCheckedChange={(v) => setData('status', v)} />
                                        <Label htmlFor="status-main">{data.status ? 'Aktifkan Gelombang' : 'Nonaktifkan Gelombang'}</Label>
                                    </div>
                                    <p className="text-sm text-muted-foreground">Gelombang aktif digunakan untuk pendaftaran.</p>
                                </Section>
                            </CardContent>
                        </Card>

                        <div className="flex justify-end gap-4">
                            <Button type="button" variant="outline" onClick={goBack} disabled={processing}>
                                <ArrowLeft size={16} /> Batal
                            </Button>
                            <Button type="submit" disabled={processing}>
                                <Save size={16} /> {processing ? 'Menyimpan...' : 'Simpan'}
                            </Button>
                        </div>
                    </form>
                </div>
            </>
        </AppLayout>
    );
};

export default Edit;
