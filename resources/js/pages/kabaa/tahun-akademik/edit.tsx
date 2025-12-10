import React from "react";
import AppLayout from "@/layouts/app-layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import { Header } from "@/components/header";
import { ArrowLeft, Save } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { showSwal } from "@/utils/swal";
import { PageProps } from "@/types/index";
import DatePicker from '@/components/ui/date-picker';
import { DateRangePicker } from '@/components/ui/date-range-picker';
import { useTranslation } from "react-i18next";
import { Prodi } from "@/types/master-data/prodi";
import { Program } from "@/types/master-data/program";
import { TahunAkademik } from "@/types/kabaa/tahun-akademik";

type TahunAkademikForm = {
  prodi_id: string;
  program_id: string;
  tahun: string;
  nama_tahun_akademik: string;
  waktu_krs: { from: string; to: string };
  krs_online: { from: string; to: string };
  waktu_ubah_krs: { from: string; to: string };
  waktu_kuliah: { from: string; to: string };
  waktu_bayar: { from: string; to: string };
  waktu_uts: { from: string; to: string };
  waktu_uas: { from: string; to: string };
  set_cuti: string;
  tanggal_nilai: string;
  catatan: string;
  termasuk_semester_pendek: boolean;
  ada_bipot: boolean;
  ada_calon_mahasiswa: boolean;
  status: boolean;
};

// Tambahkan type untuk data dari backend
interface EditTahunAkademikProps extends PageProps {
    prodis: Prodi[];
    programs: Program[];
    tahunAkademik: TahunAkademik;
}

export default function EditTahunAkademik() {
    const { t } = useTranslation();
    // Ganti usePage agar tahunAkademik pakai TahunAkademikData
    const { prodis, programs, tahunAkademik } = usePage<EditTahunAkademikProps>().props;

    // Helper: convert DB value to {from, to} for date range
    const toRange = (mulai: string, selesai: string) => ({ from: mulai || '', to: selesai || '' });

    const { data, setData, put, processing, errors } = useForm<TahunAkademikForm>({
        prodi_id: tahunAkademik.prodi_id?.toString() || '',
        program_id: tahunAkademik.program_id?.toString() || '',
        tahun: tahunAkademik.tahun || '',
        nama_tahun_akademik: tahunAkademik.nama_tahun_akademik || '',
        waktu_krs: toRange(tahunAkademik.waktu_krs_mulai, tahunAkademik.waktu_krs_selesai),
        krs_online: toRange(tahunAkademik.krs_online_mulai, tahunAkademik.krs_online_selesai),
        waktu_ubah_krs: toRange(tahunAkademik.waktu_ubah_krs_mulai, tahunAkademik.waktu_ubah_krs_selesai),
        waktu_kuliah: toRange(tahunAkademik.waktu_kuliah_mulai, tahunAkademik.waktu_kuliah_selesai),
        waktu_bayar: toRange(tahunAkademik.waktu_bayar_mulai, tahunAkademik.waktu_bayar_selesai),
        waktu_uts: toRange(tahunAkademik.waktu_uts_mulai, tahunAkademik.waktu_uts_selesai),
        waktu_uas: toRange(tahunAkademik.waktu_uas_mulai, tahunAkademik.waktu_uas_selesai),
        set_cuti: tahunAkademik.set_cuti || '',
        tanggal_nilai: tahunAkademik.tanggal_nilai || '',
        catatan: tahunAkademik.catatan || '',
        termasuk_semester_pendek: Boolean(tahunAkademik.termasuk_semester_pendek),
        ada_bipot: Boolean(tahunAkademik.ada_bipot),
        ada_calon_mahasiswa: Boolean(tahunAkademik.ada_calon_mahasiswa),
        status: Boolean(tahunAkademik.status),
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('kabaa.tahun-akademik.update', tahunAkademik.id), {
            onSuccess: () => {
                showSwal({
                    title: "Berhasil!",
                    text: "Data tahun akademik berhasil diubah!",
                    icon: "success",
                    showConfirmButton: false,
                    timer: 1500,
                });
            },
            onError: (errors) => {
                console.error('Error:', errors);
            }
        });
    };

    return (
        <AppLayout>
            <Head title={`Edit ${t('sidebar.kabaa.tahun_akademik')}`} />
            <div className="w-full">
                <Header
                    title={`Edit ${t('sidebar.kabaa.tahun_akademik')}`}
                    subtitle={`Mengubah data ${t('sidebar.kabaa.tahun_akademik').toLowerCase()}`}
                >
                    <Button asChild variant='outline'>
                        <Link href={route('kabaa.tahun-akademik.index')}>
                            <ArrowLeft className="size-4"/> <span className="hidden sm:inline-flex">Kembali</span>
                        </Link>
                    </Button>
                </Header>
                <div className="p-6">
                    <div className="bg-white rounded-lg shadow p-6">
                        <form onSubmit={handleSubmit} className="space-y-8">
                            {/* Top Row: 4 Columns */}
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <div>
                                    <Label htmlFor="prodi_id">Program Studi</Label>
                                    <Select value={data.prodi_id} onValueChange={v => setData('prodi_id', v)}>
                                        <SelectTrigger><SelectValue placeholder="Pilih Program Studi" /></SelectTrigger>
                                        <SelectContent>
                                            {/* Tambahkan tipe pada parameter map (prodi: Prodi) */}
                                            {prodis?.map((prodi: Prodi) => (
                                                <SelectItem key={prodi.id} value={prodi.id.toString()}>{prodi.kode_prodi} - {prodi.nama_prodi}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.prodi_id && <p className="text-red-500 text-sm mt-1">{errors.prodi_id}</p>}
                                </div>
                                <div>
                                    <Label htmlFor="program_id">Program Pendidikan</Label>
                                    <Select value={data.program_id} onValueChange={v => setData('program_id', v)}>
                                        <SelectTrigger><SelectValue placeholder="Pilih Program" /></SelectTrigger>
                                        <SelectContent>
                                            {/* Tambahkan tipe pada parameter map (program: Program) */}
                                            {programs?.map((program: Program) => (
                                                <SelectItem key={program.id} value={program.id.toString()}>{program.nama}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.program_id && <p className="text-red-500 text-sm mt-1">{errors.program_id}</p>}
                                </div>
                                <div>
                                    <Label htmlFor="tahun">Tahun Akademik</Label>
                                    <Input id="tahun" value={data.tahun} onChange={e => setData('tahun', e.target.value)} placeholder="20242" />
                                    {errors.tahun && <p className="text-red-500 text-sm mt-1">{errors.tahun}</p>}
                                </div>
                                <div>
                                    <Label htmlFor="nama_tahun_akademik">Nama Tahun Akademik</Label>
                                    <Input id="nama_tahun_akademik" value={data.nama_tahun_akademik} onChange={e => setData('nama_tahun_akademik', e.target.value)} placeholder="Masukkan Nama Tahun Akademik" />
                                    {errors.nama_tahun_akademik && <p className="text-red-500 text-sm mt-1">{errors.nama_tahun_akademik}</p>}
                                </div>
                            </div>

                            {/* Date Ranges: 3 Columns per row */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <Label>Waktu KRS</Label>
                                    <DateRangePicker
                                        date={data.waktu_krs}
                                        setDate={range => setData('waktu_krs', range)}
                                        label="Waktu KRS"
                                    />
                                    {((errors as Record<string, string>)['waktu_krs.from'] || (errors as Record<string, string>)['waktu_krs.to']) && (
                                        <p className="text-red-500 text-sm mt-1">{(errors as Record<string, string>)['waktu_krs.from'] || (errors as Record<string, string>)['waktu_krs.to']}</p>
                                    )}
                                </div>
                                <div>
                                    <Label>KRS Online</Label>
                                    <DateRangePicker
                                        date={data.krs_online}
                                        setDate={range => setData('krs_online', range)}
                                        label="KRS Online"
                                    />
                                    {((errors as Record<string, string>)['krs_online.from'] || (errors as Record<string, string>)['krs_online.to']) && (
                                        <p className="text-red-500 text-sm mt-1">{(errors as Record<string, string>)['krs_online.from'] || (errors as Record<string, string>)['krs_online.to']}</p>
                                    )}
                                </div>
                                <div>
                                    <Label>Waktu Ubah KRS</Label>
                                    <DateRangePicker
                                        date={data.waktu_ubah_krs}
                                        setDate={range => setData('waktu_ubah_krs', range)}
                                        label="Waktu Ubah KRS"
                                    />
                                    {((errors as Record<string, string>)['waktu_ubah_krs.from'] || (errors as Record<string, string>)['waktu_ubah_krs.to']) && (
                                        <p className="text-red-500 text-sm mt-1">{(errors as Record<string, string>)['waktu_ubah_krs.from'] || (errors as Record<string, string>)['waktu_ubah_krs.to']}</p>
                                    )}
                                </div>
                                <div>
                                    <Label>Waktu Kuliah</Label>
                                    <DateRangePicker
                                        date={data.waktu_kuliah}
                                        setDate={range => setData('waktu_kuliah', range)}
                                        label="Waktu Kuliah"
                                    />
                                    {((errors as Record<string, string>)['waktu_kuliah.from'] || (errors as Record<string, string>)['waktu_kuliah.to']) && (
                                        <p className="text-red-500 text-sm mt-1">{(errors as Record<string, string>)['waktu_kuliah.from'] || (errors as Record<string, string>)['waktu_kuliah.to']}</p>
                                    )}
                                </div>
                                <div>
                                    <Label>Waktu Bayar</Label>
                                    <DateRangePicker
                                        date={data.waktu_bayar}
                                        setDate={range => setData('waktu_bayar', range)}
                                        label="Waktu Bayar"
                                    />
                                    {((errors as Record<string, string>)['waktu_bayar.from'] || (errors as Record<string, string>)['waktu_bayar.to']) && (
                                        <p className="text-red-500 text-sm mt-1">{(errors as Record<string, string>)['waktu_bayar.from'] || (errors as Record<string, string>)['waktu_bayar.to']}</p>
                                    )}
                                </div>
                                <div>
                                    <Label>Waktu UTS</Label>
                                    <DateRangePicker
                                        date={data.waktu_uts}
                                        setDate={range => setData('waktu_uts', range)}
                                        label="Waktu UTS"
                                    />
                                    {((errors as Record<string, string>)['waktu_uts.from'] || (errors as Record<string, string>)['waktu_uts.to']) && (
                                        <p className="text-red-500 text-sm mt-1">{(errors as Record<string, string>)['waktu_uts.from'] || (errors as Record<string, string>)['waktu_uts.to']}</p>
                                    )}
                                </div>
                                <div>
                                    <Label>Waktu UAS</Label>
                                    <DateRangePicker
                                        date={data.waktu_uas}
                                        setDate={range => setData('waktu_uas', range)}
                                        label="Waktu UAS"
                                    />
                                    {((errors as Record<string, string>)['waktu_uas.from'] || (errors as Record<string, string>)['waktu_uas.to']) && (
                                        <p className="text-red-500 text-sm mt-1">{(errors as Record<string, string>)['waktu_uas.from'] || (errors as Record<string, string>)['waktu_uas.to']}</p>
                                    )}
                                </div>
                                <div>
                                    <Label>Set Cuti</Label>
                                    <DatePicker
                                        date={data.set_cuti}
                                        setDate={date => setData('set_cuti', date)}
                                        label="Set Cuti"
                                    />
                                    {errors.set_cuti && <p className="text-red-500 text-sm mt-1">{errors.set_cuti}</p>}
                                </div>
                                <div>
                                    <Label>Tanggal Nilai:</Label>
                                    <DatePicker
                                        date={data.tanggal_nilai}
                                        setDate={date => setData('tanggal_nilai', date)}
                                        label="Tanggal Nilai"
                                    />
                                    {errors.tanggal_nilai && <p className="text-red-500 text-sm mt-1">{errors.tanggal_nilai}</p>}
                                </div>
                            </div>



                            {/* Catatan */}
                            <div>
                                <Label>Catatan</Label>
                                <Textarea value={data.catatan} onChange={e => setData('catatan', e.target.value)} />
                                {errors.catatan && <p className="text-red-500 text-sm mt-1">{errors.catatan}</p>}
                            </div>

                            {/* Checkbox Row */}
                            <div className="flex flex-wrap gap-8 items-center pt-2">
                                <div className="flex items-center space-x-2">
                                    <Checkbox id="termasuk_semester_pendek" checked={data.termasuk_semester_pendek} onCheckedChange={v => setData('termasuk_semester_pendek', Boolean(v))} />
                                    <Label htmlFor="termasuk_semester_pendek">Termasuk Semester Pendek?</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Checkbox id="ada_bipot" checked={data.ada_bipot} onCheckedChange={v => setData('ada_bipot', Boolean(v))} />
                                    <Label htmlFor="ada_bipot">Ada Bipot?</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Checkbox id="ada_calon_mahasiswa" checked={data.ada_calon_mahasiswa} onCheckedChange={v => setData('ada_calon_mahasiswa', Boolean(v))} />
                                    <Label htmlFor="ada_calon_mahasiswa">Ada Calon Mahasiswa?</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Checkbox id="status" checked={data.status} onCheckedChange={v => setData('status', Boolean(v))} />
                                    <Label htmlFor="status">Status?</Label>
                                </div>
                            </div>

                            <div className="flex ">
                                <Button asChild variant='outline' className="mr-2">
                                    <Link href={route('kabaa.tahun-akademik.index')}>
                                        <ArrowLeft className="size-4" /> <span className="hidden sm:inline-flex">Kembali</span>
                                    </Link>
                                </Button>
                                <Button type="submit" disabled={processing}>
                                    <Save className="size-4 mr-2" /> Simpan
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
