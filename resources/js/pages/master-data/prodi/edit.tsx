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
import { showSwal } from "@/utils/swal";
import { Fakultas } from "@/types/master-data/fakultas";
import { Jenjang } from "@/types/master-data/jenjang";
import { PageProps } from "@/types/index";
import DatePicker from '@/components/ui/date-picker';
import { Prodi } from "@/types/master-data/prodi";

interface CreateProdiProps extends PageProps {
    allFakultas: Fakultas[];
    jenjangs: Jenjang[];
    prodi: Prodi; // singular for edit
    prodis: Prodi[]; // plural for looping
}

export default function EditProdi() {
    const { allFakultas, jenjangs, prodi, prodis } = usePage<CreateProdiProps>().props;
    // prodi is the current item to edit
    const { data, setData, put, processing, errors, reset } = useForm({
        // Basic Info
        kode_prodi: prodi?.kode_prodi || '',
        nama_prodi: prodi?.nama_prodi || '',
        fakultas_id: prodi?.fakultas_id?.toString() || '',
        nama_inggris: prodi?.nama_inggris || '',
        jenjang: prodi?.jenjang || '',
        gelar: prodi?.gelar || '',

        // Format Fields
        format_nim: prodi?.format_nim || '',
        format_ijazah: prodi?.format_ijazah || '',
        file_ijazah: prodi?.file_ijazah || '',
        format_sk: prodi?.format_sk || '',
        format_no_surat_jurusan: prodi?.format_no_surat_jurusan || '',

        // Settings
        gunakan_nim_sementara: prodi?.gunakan_nim_sementara || false,
        dapat_pindah_ke_prodi: Array.isArray(prodi?.dapat_pindah_ke_prodi)
            ? prodi.dapat_pindah_ke_prodi
            : prodi?.dapat_pindah_ke_prodi
                ? [prodi.dapat_pindah_ke_prodi]
                : [],
        nama_sesi: prodi?.nama_sesi || 'Semester',
        cek_prasyarat: prodi?.cek_prasyarat || false,

        // SKS & Credits
        total_sks_lulus: prodi?.total_sks_lulus || 0,
        default_sks: prodi?.default_sks || 0,
        default_jumlah_kehadiran: prodi?.default_jumlah_kehadiran || 16,

        // DIKTI Info
        kode_prodi_dikti: prodi?.kode_prodi_dikti || '',
        pajak_honor_dosen: prodi?.pajak_honor_dosen || 10,
        tidak_aktif: prodi?.tidak_aktif || false,

        // Pejabat
        nama_pejabat: prodi?.nama_pejabat || '',
        nama_jabatan: prodi?.nama_jabatan || '',

        // Study Period
        normal_studi: prodi?.normal_studi || 0,
        batas_studi: prodi?.batas_studi || 0,
        jml_sesi_tahun: prodi?.jml_sesi_tahun || 0,

        // SK DIKTI
        no_sk_dikti: prodi?.no_sk_dikti || '',
        tanggal_sk_dikti: prodi?.tanggal_sk_dikti || '',

        // SK BAN
        no_sk_ban: prodi?.no_sk_ban || '',
        tanggal_sk_ban: prodi?.tanggal_sk_ban || '',

        // Akreditasi
        akreditasi: prodi?.akreditasi || '',
        status: prodi?.status || 'aktif',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('master-data.prodi.update', prodi.id), {
            onSuccess: () => {
                showSwal({
                    title: "Berhasil!",
                    text: "Data program studi berhasil diupdate!",
                    icon: "success",
                    showConfirmButton: false,
                    timer: 1500,
                });
                reset();
            },
            onError: (errors) => {
                console.error('Error:', errors);
            }
        });
    };

    const handleProdiSelection = (prodiId: string, checked: boolean) => {
        if (checked) {
            setData('dapat_pindah_ke_prodi', [...data.dapat_pindah_ke_prodi, prodiId]);
        } else {
            setData('dapat_pindah_ke_prodi', data.dapat_pindah_ke_prodi.filter(id => id !== prodiId));
        }
    };

    return (
        <>
            <Head title="Edit Program Studi" />
            <div className="w-full">
                <Header
                    title="Edit Program Studi"
                    subtitle={`Mengedit program studi untuk fakultas `}
                >
                    <Button asChild variant='outline'>
                        <Link href={route('master-data.fakultas.index')}>
                            <ArrowLeft className="size-4"/> <span className="hidden sm:inline-flex">Kembali</span>
                        </Link>
                    </Button>
                </Header>

                <div className="p-6">
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="mb-6">
                            <h3 className="text-lg font-semibold mb-2">Informasi Fakultas</h3>

                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Basic Information */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="fakultas_id">Fakultas</Label>
                                    <Select value={data.fakultas_id} onValueChange={(value) => setData('fakultas_id', value)}>
                                        <SelectTrigger className="mt-1">
                                            <SelectValue placeholder="Pilih Fakultas" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {allFakultas?.map((fakultas) => (
                                                <SelectItem key={fakultas.id} value={fakultas.id.toString()}>
                                                    {fakultas.nama_fakultas}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.fakultas_id && (
                                        <p className="text-red-500 text-sm mt-1">{errors.fakultas_id}</p>
                                    )}
                                </div>

                                <div>
                                    <Label htmlFor="kode_prodi">Program Studi</Label>
                                    <Input
                                        id="kode_prodi"
                                        type="text"
                                        value={data.kode_prodi}
                                        onChange={(e) => setData('kode_prodi', e.target.value)}
                                        placeholder="Kode Program Studi"
                                        className="mt-1"
                                    />
                                    {errors.kode_prodi && (
                                        <p className="text-red-500 text-sm mt-1">{errors.kode_prodi}</p>
                                    )}
                                </div>

                                <div>
                                    <Label htmlFor="nama_prodi">Nama</Label>
                                    <Input
                                        id="nama_prodi"
                                        type="text"
                                        value={data.nama_prodi}
                                        onChange={(e) => setData('nama_prodi', e.target.value)}
                                        placeholder="Nama Program Studi"
                                        className="mt-1"
                                    />
                                    {errors.nama_prodi && (
                                        <p className="text-red-500 text-sm mt-1">{errors.nama_prodi}</p>
                                    )}
                                </div>

                                <div>
                                    <Label htmlFor="nama_inggris">Nama Inggris</Label>
                                    <Input
                                        id="nama_inggris"
                                        type="text"
                                        value={data.nama_inggris}
                                        onChange={(e) => setData('nama_inggris', e.target.value)}
                                        placeholder="Nama dalam Bahasa Inggris"
                                        className="mt-1"
                                    />
                                    {errors.nama_inggris && (
                                        <p className="text-red-500 text-sm mt-1">{errors.nama_inggris}</p>
                                    )}
                                </div>

                                <div>
                                    <Label htmlFor="jenjang">Jenjang</Label>
                                    <Select value={data.jenjang} onValueChange={(value) => setData('jenjang', value)}>
                                        <SelectTrigger className="mt-1">
                                            <SelectValue placeholder="Pilih Jenjang" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {jenjangs?.map((jenjang) => (
                                                <SelectItem key={jenjang.id} value={jenjang.kode}>
                                                    {jenjang.kode + " - " +jenjang.nama}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.jenjang && (
                                        <p className="text-red-500 text-sm mt-1">{errors.jenjang}</p>
                                    )}
                                </div>

                                <div>
                                    <Label htmlFor="gelar">Gelar</Label>
                                    <Input
                                        id="gelar"
                                        type="text"
                                        value={data.gelar}
                                        onChange={(e) => setData('gelar', e.target.value)}
                                        placeholder="Gelar Lulusan"
                                        className="mt-1"
                                    />
                                    {errors.gelar && (
                                        <p className="text-red-500 text-sm mt-1">{errors.gelar}</p>
                                    )}
                                </div>
                            </div>

                            {/* Format Fields */}
                            <div className="space-y-4">
                                <h4 className="text-md font-semibold">Format & Template</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <Label htmlFor="format_nim">Format NIM</Label>
                                        <Input
                                            id="format_nim"
                                            type="text"
                                            value={data.format_nim}
                                            onChange={(e) => setData('format_nim', e.target.value)}
                                            placeholder="Format NIM"
                                            className="mt-1"
                                        />
                                        {errors.format_nim && (
                                            <p className="text-red-500 text-sm mt-1">{errors.format_nim}</p>
                                        )}
                                    </div>

                                    <div>
                                        <Label htmlFor="format_ijazah">Format Ijazah</Label>
                                        <Input
                                            id="format_ijazah"
                                            type="text"
                                            value={data.format_ijazah}
                                            onChange={(e) => setData('format_ijazah', e.target.value)}
                                            placeholder="Format Ijazah"
                                            className="mt-1"
                                        />
                                        {errors.format_ijazah && (
                                            <p className="text-red-500 text-sm mt-1">{errors.format_ijazah}</p>
                                        )}
                                    </div>

                                    <div>
                                        <Label htmlFor="file_ijazah">File Ijazah</Label>
                                        <Input
                                            id="file_ijazah"
                                            type="text"
                                            value={data.file_ijazah}
                                            onChange={(e) => setData('file_ijazah', e.target.value)}
                                            placeholder="File Template Ijazah"
                                            className="mt-1"
                                        />
                                        {errors.file_ijazah && (
                                            <p className="text-red-500 text-sm mt-1">{errors.file_ijazah}</p>
                                        )}
                                    </div>

                                    <div>
                                        <Label htmlFor="format_sk">Format SK</Label>
                                        <Input
                                            id="format_sk"
                                            type="text"
                                            value={data.format_sk}
                                            onChange={(e) => setData('format_sk', e.target.value)}
                                            placeholder="Format SK"
                                            className="mt-1"
                                        />
                                        {errors.format_sk && (
                                            <p className="text-red-500 text-sm mt-1">{errors.format_sk}</p>
                                        )}
                                    </div>

                                    <div className="md:col-span-2">
                                        <Label htmlFor="format_no_surat_jurusan">Format No Surat Jurusan</Label>
                                        <Input
                                            id="format_no_surat_jurusan"
                                            type="text"
                                            value={data.format_no_surat_jurusan}
                                            onChange={(e) => setData('format_no_surat_jurusan', e.target.value)}
                                            placeholder="Format No Surat Jurusan"
                                            className="mt-1"
                                        />
                                        {errors.format_no_surat_jurusan && (
                                            <p className="text-red-500 text-sm mt-1">{errors.format_no_surat_jurusan}</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Settings */}
                            <div className="space-y-4">
                                <h4 className="text-md font-semibold">Pengaturan</h4>
                                <div className="space-y-3">
                                    <div className="flex items-center space-x-2">
                                        <Checkbox
                                            id="gunakan_nim_sementara"
                                            checked={data.gunakan_nim_sementara}
                                            onCheckedChange={(checked) => setData('gunakan_nim_sementara', Boolean(checked))}
                                        />
                                        <Label htmlFor="gunakan_nim_sementara">Gunakan NIM Sementara?</Label>
                                    </div>

                                    <div className="space-y-2">
                                        <Label>Dapat Pindah ke Prodi</Label>
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                                            {prodis.map((prodiItem) => (
                                                <div key={prodiItem.id} className="flex items-center space-x-2">
                                                    <Checkbox
                                                        id={`prodi-${prodiItem.kode_prodi}`}
                                                        checked={data.dapat_pindah_ke_prodi.includes(prodiItem.kode_prodi)}
                                                        onCheckedChange={(checked) => handleProdiSelection(prodiItem.kode_prodi, Boolean(checked))}
                                                    />
                                                    <Label htmlFor={`prodi-${prodiItem.kode_prodi}`} className="text-sm">
                                                        {prodiItem.kode_prodi} - {prodiItem.nama_prodi}
                                                    </Label>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <Label htmlFor="nama_sesi">Nama Sesi</Label>
                                            <Select value={data.nama_sesi} onValueChange={(value) => setData('nama_sesi', value)}>
                                                <SelectTrigger className="mt-1">
                                                    <SelectValue placeholder="Pilih Nama Sesi" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="Semester">Semester</SelectItem>
                                                    <SelectItem value="Catur Wulan">Catur Wulan</SelectItem>
                                                    <SelectItem value="Tri Wulan">Tri Wulan</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            {errors.nama_sesi && (
                                                <p className="text-red-500 text-sm mt-1">{errors.nama_sesi}</p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-2">
                                        <Checkbox
                                            id="cek_prasyarat"
                                            checked={data.cek_prasyarat}
                                            onCheckedChange={(checked) => setData('cek_prasyarat', Boolean(checked))}
                                        />
                                        <Label htmlFor="cek_prasyarat">Cek Prasyarat</Label>
                                        <span className="text-sm text-gray-500">mata kuliah yang KRS akan mengecek KRS dari mengecek MK prasyarat.</span>
                                    </div>
                                </div>
                            </div>

                            {/* SKS & Credits */}
                            <div className="space-y-4">
                                <h4 className="text-md font-semibold">SKS & Kredit</h4>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div>
                                        <Label htmlFor="total_sks_lulus">Total SKS Lulus</Label>
                                        <Input
                                            id="total_sks_lulus"
                                            type="number"
                                            value={data.total_sks_lulus}
                                            onChange={(e) => setData('total_sks_lulus', parseInt(e.target.value) || 0)}
                                            className="mt-1"
                                        />
                                        {errors.total_sks_lulus && (
                                            <p className="text-red-500 text-sm mt-1">{errors.total_sks_lulus}</p>
                                        )}
                                    </div>

                                    <div>
                                        <Label htmlFor="default_sks">Default SKS</Label>
                                        <Input
                                            id="default_sks"
                                            type="number"
                                            value={data.default_sks}
                                            onChange={(e) => setData('default_sks', parseInt(e.target.value) || 0)}
                                            className="mt-1"
                                        />
                                        {errors.default_sks && (
                                            <p className="text-red-500 text-sm mt-1">{errors.default_sks}</p>
                                        )}
                                    </div>

                                    <div>
                                        <Label htmlFor="default_jumlah_kehadiran">Default Jumlah Kehadiran</Label>
                                        <Input
                                            id="default_jumlah_kehadiran"
                                            type="number"
                                            value={data.default_jumlah_kehadiran}
                                            onChange={(e) => setData('default_jumlah_kehadiran', parseInt(e.target.value) || 16)}
                                            className="mt-1"
                                        />
                                        {errors.default_jumlah_kehadiran && (
                                            <p className="text-red-500 text-sm mt-1">{errors.default_jumlah_kehadiran}</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* DIKTI Information */}
                            <div className="space-y-4">
                                <h4 className="text-md font-semibold">Informasi DIKTI</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <Label htmlFor="kode_prodi_dikti">Kode Prodi DIKTI</Label>
                                        <Input
                                            id="kode_prodi_dikti"
                                            type="text"
                                            value={data.kode_prodi_dikti}
                                            onChange={(e) => setData('kode_prodi_dikti', e.target.value)}
                                            placeholder="Kode Prodi DIKTI"
                                            className="mt-1"
                                        />
                                        {errors.kode_prodi_dikti && (
                                            <p className="text-red-500 text-sm mt-1">{errors.kode_prodi_dikti}</p>
                                        )}
                                    </div>

                                    <div>
                                        <Label htmlFor="pajak_honor_dosen">Pajak Honor Dosen (%)</Label>
                                        <Input
                                            id="pajak_honor_dosen"
                                            type="number"
                                            value={data.pajak_honor_dosen}
                                            onChange={(e) => setData('pajak_honor_dosen', parseInt(e.target.value) || 10)}
                                            className="mt-1"
                                        />
                                        {errors.pajak_honor_dosen && (
                                            <p className="text-red-500 text-sm mt-1">{errors.pajak_honor_dosen}</p>
                                        )}
                                    </div>
                                </div>

                                <div className="flex items-center space-x-2">
                                    <Checkbox
                                        id="tidak_aktif"
                                        checked={data.tidak_aktif}
                                        onCheckedChange={(checked) => setData('tidak_aktif', Boolean(checked))}
                                    />
                                    <Label htmlFor="tidak_aktif">Tidak aktif?</Label>
                                </div>
                            </div>

                            {/* Pejabat Jurusan */}
                            <div className="space-y-4">
                                <h4 className="text-md font-semibold">Pejabat Jurusan</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <Label htmlFor="nama_pejabat">Nama Pejabat</Label>
                                        <Input
                                            id="nama_pejabat"
                                            type="text"
                                            value={data.nama_pejabat}
                                            onChange={(e) => setData('nama_pejabat', e.target.value)}
                                            placeholder="Nama Pejabat"
                                            className="mt-1"
                                        />
                                        {errors.nama_pejabat && (
                                            <p className="text-red-500 text-sm mt-1">{errors.nama_pejabat}</p>
                                        )}
                                    </div>

                                    <div>
                                        <Label htmlFor="nama_jabatan">Nama Jabatan</Label>
                                        <Input
                                            id="nama_jabatan"
                                            type="text"
                                            value={data.nama_jabatan}
                                            onChange={(e) => setData('nama_jabatan', e.target.value)}
                                            placeholder="Nama Jabatan"
                                            className="mt-1"
                                        />
                                        {errors.nama_jabatan && (
                                            <p className="text-red-500 text-sm mt-1">{errors.nama_jabatan}</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Batas Studi */}
                            <div className="space-y-4">
                                <h4 className="text-md font-semibold">Batas Studi</h4>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div>
                                        <Label htmlFor="normal_studi">Normal Studi</Label>
                                        <div className="flex">
                                            <Input
                                                id="normal_studi"
                                                type="number"
                                                value={data.normal_studi}
                                                onChange={(e) => setData('normal_studi', parseInt(e.target.value) || 0)}
                                                className="mt-1"
                                            />
                                            <span className="mt-1 ml-2 text-sm text-gray-500">Sesi/Semester</span>
                                        </div>
                                        {errors.normal_studi && (
                                            <p className="text-red-500 text-sm mt-1">{errors.normal_studi}</p>
                                        )}
                                    </div>

                                    <div>
                                        <Label htmlFor="batas_studi">Batas Studi</Label>
                                        <div className="flex">
                                            <Input
                                                id="batas_studi"
                                                type="number"
                                                value={data.batas_studi}
                                                onChange={(e) => setData('batas_studi', parseInt(e.target.value) || 0)}
                                                className="mt-1"
                                            />
                                            <span className="mt-1 ml-2 text-sm text-gray-500">Sesi/Semester</span>
                                        </div>
                                        {errors.batas_studi && (
                                            <p className="text-red-500 text-sm mt-1">{errors.batas_studi}</p>
                                        )}
                                    </div>

                                    <div>
                                        <Label htmlFor="jml_sesi_tahun">Jml Sesi/Tahun</Label>
                                        <div className="flex">
                                            <Input
                                                id="jml_sesi_tahun"
                                                type="number"
                                                value={data.jml_sesi_tahun}
                                                onChange={(e) => setData('jml_sesi_tahun', parseInt(e.target.value) || 0)}
                                                className="mt-1"
                                            />
                                            <span className="mt-1 ml-2 text-sm text-gray-500">per tahun</span>
                                        </div>
                                        {errors.jml_sesi_tahun && (
                                            <p className="text-red-500 text-sm mt-1">{errors.jml_sesi_tahun}</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Surat Keputusan */}
                            <div className="space-y-4">
                                <h4 className="text-md font-semibold">Surat Keputusan</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <Label htmlFor="no_sk_dikti">No SK DIKTI</Label>
                                        <Input
                                            id="no_sk_dikti"
                                            type="text"
                                            value={data.no_sk_dikti}
                                            onChange={(e) => setData('no_sk_dikti', e.target.value)}
                                            placeholder="No SK DIKTI"
                                            className="mt-1"
                                        />
                                        {errors.no_sk_dikti && (
                                            <p className="text-red-500 text-sm mt-1">{errors.no_sk_dikti}</p>
                                        )}
                                    </div>

                                    <div>
                                        <Label htmlFor="tanggal_sk_dikti">Tanggal SK DIKTI</Label>
                                       <DatePicker date={data.tanggal_sk_dikti || ''} setDate={(e: string) => setData('tanggal_sk_dikti', e)} label="Pilih tanggal tanggal sk dikti"/>
                                                   <p className="text-red-500 text-xs">{errors.tanggal_sk_dikti}</p>
                                        {errors.tanggal_sk_dikti && (
                                            <p className="text-red-500 text-sm mt-1">{errors.tanggal_sk_dikti}</p>
                                        )}
                                    </div>

                                    <div>
                                        <Label htmlFor="no_sk_ban">No SK BAN</Label>
                                        <Input
                                            id="no_sk_ban"
                                            type="text"
                                            value={data.no_sk_ban}
                                            onChange={(e) => setData('no_sk_ban', e.target.value)}
                                            placeholder="No SK BAN"
                                            className="mt-1"
                                        />
                                        {errors.no_sk_ban && (
                                            <p className="text-red-500 text-sm mt-1">{errors.no_sk_ban}</p>
                                        )}
                                    </div>

                                    <div>
                                        <Label htmlFor="tanggal_sk_ban">Tanggal SK BAN</Label>
                                       <DatePicker date={data.tanggal_sk_ban || ''} setDate={(e: string) => setData('tanggal_sk_ban', e)} label="Pilih tanggal tanggal sk ban"/>
                                        {errors.tanggal_sk_ban && (
                                            <p className="text-red-500 text-sm mt-1">{errors.tanggal_sk_ban}</p>
                                        )}
                                    </div>

                                    <div>
                                        <Label htmlFor="akreditasi">Akreditasi</Label>
                                        <Input
                                            id="akreditasi"
                                            type="text"
                                            value={data.akreditasi}
                                            onChange={(e) => setData('akreditasi', e.target.value)}
                                            placeholder="Akreditasi"
                                            className="mt-1"
                                        />
                                        {errors.akreditasi && (
                                            <p className="text-red-500 text-sm mt-1">{errors.akreditasi}</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center gap-4 pt-6">
                                <Button variant="outline" asChild>
                                    <Link href={route('master-data.fakultas.index')}><ArrowLeft /> Kembali</Link>
                                </Button>
                                <Button type="submit" disabled={processing}>
                                    {processing ? (
                                        <>
                                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                            Menyimpan...
                                        </>
                                    ) : (
                                        <>
                                            <Save className="size-4" />
                                            Simpan
                                        </>
                                    )}
                                </Button>


                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}

EditProdi.layout = (page: React.ReactNode) => <AppLayout children={page} />;
