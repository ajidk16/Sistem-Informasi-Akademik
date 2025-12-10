import React from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { Header } from '@/components/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ArrowLeft, LoaderCircle, Save } from 'lucide-react';
import { showSwal } from '@/utils/swal';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Prodi } from '@/types/master-data/prodi';
import { Kampus } from '@/types/master-data/kampus';
import { PageProps } from '@/types/index';

type RuangEditPageProps = PageProps<{
  ruang: Record<string, unknown>;
  allProdi: Prodi[];
  allKampus: Kampus[];
}>;

export default function Edit() {
  const { ruang, allProdi = [], allKampus = [] } = usePage<RuangEditPageProps>().props;
  const { data, setData, put, processing, errors, reset } = useForm({
    kode: ruang.kode || '',
    nama: ruang.nama || '',
    rfid: ruang.rfid || '',
    prodi_id: ruang.prodi_id || [],
    kampus_id: ruang.kampus_id ? String(ruang.kampus_id) : '',
    lantai: ruang.lantai !== undefined && ruang.lantai !== null ? String(ruang.lantai) : '0',
    untuk_kuliah: ruang.untuk_kuliah ?? true,
    kapasitas: ruang.kapasitas !== undefined && ruang.kapasitas !== null ? String(ruang.kapasitas) : '0',
    kapasitas_ujian: ruang.kapasitas_ujian !== undefined && ruang.kapasitas_ujian !== null ? String(ruang.kapasitas_ujian) : '0',
    jumlah_kolom_ujian: ruang.jumlah_kolom_ujian !== undefined && ruang.jumlah_kolom_ujian !== null ? String(ruang.jumlah_kolom_ujian) : '0',
    usm: ruang.usm ?? false,
    keterangan: ruang.keterangan || '',
    status: ruang.status || 'aktif',
  });

  // Handler for multi-select prodi
  const handleProdiChange = (id: number) => {
    const prodiArr = Array.isArray(data.prodi_id) ? data.prodi_id : [];
    setData('prodi_id', prodiArr.includes(id)
      ? prodiArr.filter(pid => pid !== id)
      : [...prodiArr, id]
    );
  };

  const updateData = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const submitData = {
      ...data,
      kampus_id: data.kampus_id !== '' ? Number(data.kampus_id) : undefined,
      lantai: data.lantai !== '' ? Number(data.lantai) : undefined,
      kapasitas: data.kapasitas !== '' ? Number(data.kapasitas) : 0,
      kapasitas_ujian: data.kapasitas_ujian !== '' ? Number(data.kapasitas_ujian) : 0,
      jumlah_kolom_ujian: data.jumlah_kolom_ujian !== '' ? Number(data.jumlah_kolom_ujian) : 0,
    };
    put(route('master-data.ruang.update', ruang.id), {
      ...submitData,
      onSuccess: () => {
        showSwal({
          title: 'Success!',
          text: 'Data ruang berhasil diupdate!',
          icon: 'success',
          showConfirmButton: false,
          timer: 1500,
        });
        reset();
      },
    });
  };

  return (
    <>
      <Head title="Edit Ruang" />
      <div className="w-full">
        <Header title="Edit Data Ruang" subtitle="Halaman ini digunakan untuk mengedit data ruang" />
        <div className="p-6">
          <Card>
            <CardHeader>
              <CardTitle>Edit Ruang</CardTitle>
              <CardDescription>Form ini digunakan untuk mengedit data ruang</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={updateData} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Kode */}
                <div className="mb-4 flex flex-col gap-2">
                  <Label>Kode</Label>
                  <Input type="text" value={data.kode} onChange={e => setData('kode', e.target.value)} placeholder="Masukkan kode ruang" />
                  <p className="text-red-500 text-xs">{errors.kode}</p>
                </div>
                {/* Nama */}
                <div className="mb-4 flex flex-col gap-2">
                  <Label>Nama</Label>
                  <Input type="text" value={data.nama} onChange={e => setData('nama', e.target.value)} placeholder="Masukkan nama ruang" />
                  <p className="text-red-500 text-xs">{errors.nama}</p>
                </div>
                {/* RFID */}
                <div className="mb-4 flex flex-col gap-2">
                  <Label>RFID</Label>
                  <Input type="text" value={data.rfid} onChange={e => setData('rfid', e.target.value)} placeholder="Masukkan kode RFID (opsional)" />
                  <p className="text-red-500 text-xs">{errors.rfid}</p>
                </div>
                {/* Prodi (multi-select as checkbox grid) */}
                <div className="mb-4 flex flex-col gap-2 ">
                  <Label>Prodi</Label>
                  <div className="grid grid-cols-2 md:grid-cols-1 gap-2">
                    {allProdi.map((prodi: Prodi) => (
                      <div key={prodi.id} className="flex items-center gap-2">
                        <Checkbox
                          id={`prodi-${prodi.id}`}
                          checked={data.prodi_id.includes(prodi.id)}
                          onCheckedChange={() => handleProdiChange(prodi.id)}
                        />
                        <Label htmlFor={`prodi-${prodi.id}`}>{prodi.nama_prodi}</Label>
                      </div>
                    ))}
                  </div>
                  <p className="text-red-500 text-xs">{errors.prodi_id}</p>
                </div>
                {/* Kampus */}
                <div className="mb-4 flex flex-col gap-2">
                  <Label>Kampus</Label>
                  <Select value={data.kampus_id} onValueChange={v => setData('kampus_id', v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih Kampus" />
                    </SelectTrigger>
                    <SelectContent>
                      {allKampus.map((kampus: Kampus) => (
                        <SelectItem key={kampus.id} value={String(kampus.id)}>
                          {kampus.nama}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-red-500 text-xs">{errors.kampus_id}</p>
                </div>
                {/* Lantai, Kapasitas, Kapasitas Ujian, Jumlah Kolom Ujian dalam 1 baris */}
                <div className="mb-4 flex flex-col md:flex-row gap-2 md:col-span-2">
                  <div className="flex-1 flex flex-col gap-2">
                    <Label>Lantai</Label>
                    <Input type="number" value={data.lantai} onChange={e => setData('lantai', e.target.value)} placeholder="Lantai" />
                    <p className="text-red-500 text-xs">{errors.lantai}</p>
                  </div>
                  <div className="flex-1 flex flex-col gap-2">
                    <Label>Kapasitas</Label>
                    <Input type="number" value={data.kapasitas} onChange={e => setData('kapasitas', e.target.value)} placeholder="Kapasitas" />
                    <p className="text-red-500 text-xs">{errors.kapasitas}</p>
                  </div>
                  <div className="flex-1 flex flex-col gap-2">
                    <Label>Kapasitas Ujian</Label>
                    <Input type="number" value={data.kapasitas_ujian} onChange={e => setData('kapasitas_ujian', e.target.value)} placeholder="Kapasitas Ujian" />
                    <p className="text-red-500 text-xs">{errors.kapasitas_ujian}</p>
                  </div>
                  <div className="flex-1 flex flex-col gap-2 justify-center">
                    <Label>Jumlah Kolom Ujian</Label>
                    <Input type="number" value={data.jumlah_kolom_ujian} onChange={e => setData('jumlah_kolom_ujian', e.target.value)} placeholder="Kolom Ujian" />
                    <p className="text-red-500 text-xs">{errors.jumlah_kolom_ujian}</p>
                  </div>
                </div>
                {/* USM */}
                <div className="mb-4 flex flex-row gap-2 items-center">
                  <Checkbox checked={Boolean(data.usm)} onCheckedChange={v => setData('usm', Boolean(v))} id="usm" />
                  <Label htmlFor="usm">USM (Ujian Saringan Masuk)</Label>
                </div>
                {/* Keterangan */}
                <div className="mb-4 flex flex-col gap-2 md:col-span-2">
                  <Label>Keterangan</Label>
                  <Textarea value={data.keterangan ?? ''} onChange={e => setData('keterangan', e.target.value)} placeholder="Keterangan ruang (opsional)" />
                  <p className="text-red-500 text-xs">{errors.keterangan}</p>
                </div>
                {/* Status */}
                <div className="mb-4 flex flex-col gap-2">
                  <Label>Status</Label>
                  <Select value={data.status || 'aktif'} onValueChange={v => setData('status', v as string)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="aktif">Aktif</SelectItem>
                      <SelectItem value="nonaktif">Nonaktif</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-red-500 text-xs">{errors.status}</p>
                </div>
                {/* Actions */}
                <div className="flex items-center gap-2 md:col-span-2">
                  <Button variant="outline" asChild>
                    <Link href={route('master-data.ruang.index')}><ArrowLeft /> Kembali</Link>
                  </Button>
                  <Button variant="default" type="submit" disabled={processing}>
                    {processing ? <LoaderCircle className="animate-spin" /> : <Save />} Simpan Perubahan
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}

Edit.layout = (page: React.ReactNode) => <AppLayout children={page} />;
