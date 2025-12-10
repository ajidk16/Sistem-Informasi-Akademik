import { Head, useForm, Link, usePage } from '@inertiajs/react';
import AppLayout from "@/layouts/app-layout";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { ArrowLeft, LoaderCircle, Save } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { showSwal } from "@/utils/swal";
import { PageProps } from "@/types/index";
import KurikulumTabs from '../kurikulumTabs';
import { Header } from "@/components/header";
import { Kurikulum } from '@/types/master-data/matakuliah/kurikulum';
import { JenisMK } from '@/types/master-data/matakuliah/jenis-mk';
import { JenisKurikulum } from '@/types/master-data/matakuliah/jenis-kurikulum';
import { User } from '@/types';
import { Combobox } from '@/components/ui/combobox';
import { MasterMK } from '@/types/master-data/matakuliah/master-mk';
import { PilihanWajib } from '@/types/master-data/matakuliah/pilihan-wajib';
import { Konsentrasi } from '@/types/master-data/matakuliah/konsentrasi';
import { Matakuliah } from '@/types/master-data/matakuliah/matakuliah';

interface EditMKProps extends PageProps {
    kurikulum: Kurikulum[];
    jenismk: JenisMK[];
    jeniskurikulum: JenisKurikulum[];
    dosen: User[];
    matakuliah: Matakuliah; // <--- fix pagination type
    mastermk: MasterMK[];
    pilihanwajib: PilihanWajib[];
    konsentrasi: Konsentrasi[];
}

export default function EditMatakuliah() {
    const { matakuliah, kurikulum, jenismk, jeniskurikulum, dosen, mastermk, pilihanwajib, konsentrasi } = usePage<EditMKProps>().props;


    const { data, setData, post, processing, errors, reset } = useForm({
        master_mk_id: matakuliah?.master_mk_id?.toString() ?? '',
        jenis_pilihan_id: matakuliah?.jenis_pilihan_id?.toString() ?? '',
        konsentrasi_id: matakuliah?.konsentrasi_id?.toString() ?? '',
        singkatan: matakuliah.singkatan,
        kurikulum_id: matakuliah?.kurikulum_id?.toString() ?? '',
        jenis_mk_id: matakuliah?.jenis_mk_id?.toString() ?? '',
        jenis_kurikulum_id: matakuliah?.jenis_kurikulum_id?.toString() ?? '',
        sks_tatap_muka: matakuliah?.sks_tatap_muka ?? 0,
        sks_praktikum: matakuliah?.sks_praktikum ?? 0,
        sks_praktek_lapangan: matakuliah?.sks_praktek_lapangan ?? 0,
        sks_simulasi: matakuliah?.sks_simulasi ?? 0,
        sks_total: matakuliah?.sks_total ?? 0,
        sesi: matakuliah?.sesi ?? 1,
        jumlah_tatap_muka: matakuliah?.jumlah_tatap_muka ?? 0,
        sks_tempuh: matakuliah?.sks_tempuh ?? 0,
        sks_minimal: matakuliah?.sks_minimal ?? 0,
        ipk_minimal: matakuliah?.ipk_minimal ?? 0,
        punya_responsi: Boolean(matakuliah?.punya_responsi),
        wajib: Boolean(matakuliah?.wajib),
        praktek_kerja: Boolean(matakuliah?.praktek_kerja),
        pengenalan_lapangan: Boolean(matakuliah?.pengenalan_lapangan),
        komprehensif: Boolean(matakuliah?.komprehensif),
        kompetensi: Boolean(matakuliah?.kompetensi),
        non_sks: Boolean(matakuliah?.non_sks),
        tugas_akhir: Boolean(matakuliah?.tugas_akhir),
        penanggung_jawab_id: matakuliah?.penanggung_jawab_id?.toString() ?? '',
        keterangan: matakuliah?.keterangan ?? '',
        _method:'put'
    });

    const { t } = useTranslation();

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Assuming you're updating and not creating
        post(route('master-data.matakuliah.mata-kuliah.update', matakuliah?.id), {
            onSuccess: () => {
                showSwal({
                    title: "Success!",
                    text: "Data Matakuliah berhasil diubah!",
                    icon: "success",
                    showConfirmButton: false,
                    timer: 1500,
                });
                reset();
            },
        });
    };

    return (
        <>
            <Head title="Edit Matakuliah" />
            <Header
                title={t('master_data.mata_kuliah.title', 'Mata Kuliah')}
                subtitle={t('master_data.mata_kuliah.subtitle', 'Halaman ini digunakan untuk mengelola data mata kuliah.')}
            >
                <Button asChild variant='outline'>
                    <Link href='/dashboard/master-data/matakuliah/mata-kuliah'><ArrowLeft /> Kembali</Link>
                </Button>
            </Header>
            <div className="border-b border-gray-200 mb-6">
                <KurikulumTabs active={route().current() || ''} />
            </div>
            <div className="w-full p-6">
                <div className="space-y-6">
                    <form onSubmit={handleSubmit}>
                        <Card>
                            <CardHeader>
                                <CardTitle>Edit Matakuliah</CardTitle>
                                <CardDescription>Edit data matakuliah pada sistem</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="master_mk_id">Kode Matakuliah</Label>
                                        <Combobox
                                            options={mastermk?.map((item) => ({
                                                id: item.id.toString(),
                                                name: item.nama,
                                            })) || []}
                                            placeholder="Pilih Kode Matakuliah"
                                            message="Kode Matakuliah"
                                            value={data.master_mk_id}
                                            setValue={(id) => setData('master_mk_id', id)}
                                        />
                                        <p className="text-red-500 text-xs">{errors.master_mk_id}</p>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="singkatan">Singkatan</Label>
                                        <Input
                                            id="singkatan"
                                            placeholder='Singkatan Matakuliah'
                                            value={data.singkatan}
                                            onChange={(e) => setData('singkatan', e.target.value)}
                                        />
                                        <p className="text-red-500 text-xs">{errors.singkatan}</p>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="kurikulum">Kurikulum</Label>
                                        <Select
                                            value={data.kurikulum_id}
                                            onValueChange={(value) => setData('kurikulum_id', value)}
                                        >
                                            <SelectTrigger id="kurikulum">
                                                <SelectValue placeholder="- Pilih Kurikulum -" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {kurikulum.map((item) => (
                                                    <SelectItem key={item.id} value={item.id.toString()}>{item.nama}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <p className="text-red-500 text-xs">{errors.kurikulum_id}</p>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="jenis_mk">Jenis MK</Label>
                                        <Select
                                            value={data.jenis_mk_id}
                                            onValueChange={(value) => setData('jenis_mk_id', value)}
                                        >
                                            <SelectTrigger id="jenis_mk" >
                                                <SelectValue placeholder="- Pilih Jenis MK -" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {jenismk.map((item) => (
                                                    <SelectItem key={item.id} value={item.id.toString()}>{item.nama}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <p className="text-red-500 text-xs">{errors.jenis_mk_id}</p>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="jenis_pilihan_id">Jenis Pilihan</Label>
                                        <Select
                                            value={data.jenis_pilihan_id}
                                            onValueChange={(value) => setData('jenis_pilihan_id', value)}
                                        >
                                            <SelectTrigger id="jenis_pilihan_id" >
                                                <SelectValue placeholder="- Pilih Jenis Pilihan -" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {pilihanwajib.map((item) => (
                                                    <SelectItem key={item.id} value={item.id.toString()}>{item.nama}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <p className="text-red-500 text-xs">{errors.jenis_pilihan_id}</p>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="jenis_kurikulum_id">Jenis Kurikulum</Label>
                                        <Select
                                            value={data.jenis_kurikulum_id}
                                            onValueChange={(value) => setData('jenis_kurikulum_id', value)}
                                        >
                                            <SelectTrigger id="jenis_kurikulum_id" >
                                                <SelectValue placeholder="- Pilih Jenis Kurikulum -" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {jeniskurikulum.map((item) => (
                                                    <SelectItem key={item.id} value={item.id.toString()}>{item.nama}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <p className="text-red-500 text-xs">{errors.jenis_kurikulum_id}</p>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="konsentrasi_id">Konsentrasi</Label>
                                        <Select
                                            value={data.konsentrasi_id}
                                            onValueChange={(value) => setData('konsentrasi_id', value)}
                                        >
                                            <SelectTrigger id="konsentrasi_id" >
                                                <SelectValue placeholder="- Pilih Konsentrasi -" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {konsentrasi.map((item) => (
                                                    <SelectItem key={item.id} value={item.id.toString()}>{item.nama}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <p className="text-red-500 text-xs">{errors.konsentrasi_id}</p>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="sks_tatap_muka">SKS Tatap Muka</Label>
                                        <Input
                                            id="sks_tatap_muka"
                                            type="number"
                                            value={data.sks_tatap_muka}
                                            onChange={(e) => setData('sks_tatap_muka', Number(e.target.value))}
                                        />
                                        <p className="text-red-500 text-xs">{errors.sks_tatap_muka}</p>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="sks_praktikum">SKS Praktikum</Label>
                                        <Input
                                            id="sks_praktikum"
                                            type="number"
                                            value={data.sks_praktikum}
                                            onChange={(e) => setData('sks_praktikum', Number(e.target.value))}
                                        />
                                        <p className="text-red-500 text-xs">{errors.sks_praktikum}</p>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="sks_praktek_lapangan">SKS Praktek Lapangan</Label>
                                        <Input
                                            id="sks_praktek_lapangan"
                                            type="number"
                                            value={data.sks_praktek_lapangan}
                                            onChange={(e) => setData('sks_praktek_lapangan', Number(e.target.value))}
                                        />
                                        <p className="text-red-500 text-xs">{errors.sks_praktek_lapangan}</p>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="sks_simulasi">SKS Simulasi</Label>
                                        <Input
                                            id="sks_simulasi"
                                            type="number"
                                            value={data.sks_simulasi}
                                            onChange={(e) => setData('sks_simulasi', Number(e.target.value))}
                                        />
                                        <p className="text-red-500 text-xs">{errors.sks_simulasi}</p>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="sks_total">SKS Total</Label>
                                        <Input
                                            id="sks_total"
                                            type="number"
                                            value={data.sks_total}
                                            onChange={(e) => setData('sks_total', Number(e.target.value))}
                                        />
                                        <p className="text-red-500 text-xs">{errors.sks_total}</p>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="sesi">Sesi</Label>
                                        <Input
                                            id="sesi"
                                            type="number"
                                            value={data.sesi}
                                            onChange={(e) => setData('sesi', Number(e.target.value))}
                                        />
                                        <p className="text-red-500 text-xs">{errors.sesi}</p>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="jumlah_tatap_muka">Jumlah Tatap Muka</Label>
                                        <Input
                                            id="jumlah_tatap_muka"
                                            type="number"
                                            value={data.jumlah_tatap_muka}
                                            onChange={(e) => setData('jumlah_tatap_muka', Number(e.target.value))}
                                        />
                                        <p className="text-red-500 text-xs">{errors.jumlah_tatap_muka}</p>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="sks_tempuh">SKS Tempuh</Label>
                                        <Input
                                            id="sks_tempuh"
                                            type="number"
                                            value={data.sks_tempuh}
                                            onChange={(e) => setData('sks_tempuh', Number(e.target.value))}
                                        />
                                        <p className="text-red-500 text-xs">{errors.sks_tempuh}</p>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="sks_minimal">SKS Minimal</Label>
                                        <Input
                                            id="sks_minimal"
                                            type="number"
                                            value={data.sks_minimal}
                                            onChange={(e) => setData('sks_minimal', Number(e.target.value))}
                                        />
                                        <p className="text-red-500 text-xs">{errors.sks_minimal}</p>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="ipk_minimal">IPK Minimal</Label>
                                        <Input
                                            id="ipk_minimal"
                                            type="number"
                                            value={data.ipk_minimal}
                                            onChange={(e) => setData('ipk_minimal', Number(e.target.value))}
                                        />
                                        <p className="text-red-500 text-xs">{errors.ipk_minimal}</p>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="penanggung_jawab">Penanggung Jawab</Label>
                                        <Select
                                            value={data.penanggung_jawab_id}
                                            onValueChange={(value) => setData('penanggung_jawab_id', value)}
                                        >
                                            <SelectTrigger id="penanggung_jawab_id" >
                                                <SelectValue placeholder="- Pilih Penanggung Jawab -" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {dosen.map((item) => (
                                                    <SelectItem key={item.id} value={item.id.toString()}>{item.name}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <p className="text-red-500 text-xs">{errors.penanggung_jawab_id}</p>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="keterangan">Keterangan</Label>
                                    <Input
                                        id="keterangan"
                                        value={data.keterangan}
                                        onChange={(e) => setData('keterangan', e.target.value)}
                                    />
                                    <p className="text-red-500 text-xs">{errors.keterangan}</p>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                                    <div className="flex items-center space-x-2">
                                        <Checkbox
                                            id="punya_responsi"
                                            checked={!!data.punya_responsi}
                                            onCheckedChange={(checked) => setData('punya_responsi', Boolean(checked))}
                                        />
                                        <Label htmlFor="punya_responsi">Punya Responsi/Lab?</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Checkbox
                                            id="wajib"
                                            checked={!!data.wajib}
                                            onCheckedChange={(checked) => setData('wajib', Boolean(checked))}
                                        />
                                        <Label htmlFor="wajib">Wajib?</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Checkbox
                                            id="praktek_kerja"
                                            checked={!!data.praktek_kerja}
                                            onCheckedChange={(checked) => setData('praktek_kerja', Boolean(checked))}
                                        />
                                        <Label htmlFor="praktek_kerja">Praktek Kerja/Lap?</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Checkbox
                                            id="pengenalan_lapangan"
                                            checked={!!data.pengenalan_lapangan}
                                            onCheckedChange={(checked) => setData('pengenalan_lapangan', Boolean(checked))}
                                        />
                                        <Label htmlFor="pengenalan_lapangan">Pengenalan Lapangan</Label>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                                    <div className="flex items-center space-x-2">
                                        <Checkbox
                                            id="komprehensif"
                                            checked={!!data.komprehensif}
                                            onCheckedChange={(checked) => setData('komprehensif', Boolean(checked))}
                                        />
                                        <Label htmlFor="komprehensif">Komprehensif</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Checkbox
                                            id="kompetensi"
                                            checked={!!data.kompetensi}
                                            onCheckedChange={(checked) => setData('kompetensi', Boolean(checked))}
                                        />
                                        <Label htmlFor="kompetensi">Kompetensi</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Checkbox
                                            id="non_sks"
                                            checked={!!data.non_sks}
                                            onCheckedChange={(checked) => setData('non_sks', Boolean(checked))}
                                        />
                                        <Label htmlFor="non_sks">Non SKS</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Checkbox
                                            id="tugas_akhir"
                                            checked={!!data.tugas_akhir}
                                            onCheckedChange={(checked) => setData('tugas_akhir', Boolean(checked))}
                                        />
                                        <Label htmlFor="tugas_akhir">Tugas Akhir</Label>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button  asChild variant={'outline'}>
                                        <Link href='/dashboard/master-data/matakuliah/mata-kuliah'><ArrowLeft /> Kembali</Link>
                                    </Button>
                                    <Button variant="default" type="submit" disabled={processing}>
                                        {processing ? <LoaderCircle className="animate-spin" /> : <Save />} Simpan Data
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </form>
                </div>
            </div>
        </>
    );
}

EditMatakuliah.layout = (page: React.ReactNode) => <AppLayout children={page} />;
