import React from "react";
import { useForm, Link } from "@inertiajs/react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { UniversitasFormData } from "@/types/master-data/universitas";

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import DatePicker from '@/components/ui/date-picker';
import { ArrowLeft, LoaderCircle, Save } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from "@/components/ui/switch";
import { showSwal } from "@/utils/swal";



export default function UniversitasForm() {
  const { data, setData, post, processing, errors, reset } = useForm<UniversitasFormData>({
    kode_universitas: '',
    kode_perguruan_tinggi: '',
    name: '',
    yayasan: '',
    tanggal_berdiri: '',
    alamat: '',
    kota: '',
    kode_pos: '',
    phone: '',
    fax: '',
    email: '',
    website: '',
    no_akta: '',
    tanggal_akta: '',
    no_pengesahan: '',
    tanggal_pengesahan: '',
    logo: null,
    status: 'aktif',
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setData('logo', file);
  };

  const storeData = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    post(route('master-data.identitas.universitas.store'), {
      onSuccess: () => {
        showSwal({
          title: "Success!",
          text: "Data created successfully!",
          icon: "success",
          showConfirmButton: false,
          timer: 1500,
        });
        reset();
      },
      forceFormData: true, // penting untuk upload file!
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Tambah Universitas</CardTitle>
        <CardDescription>Form ini digunakan untuk menambahkan data universitas</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={storeData} className="space-y-4" encType="multipart/form-data">
          <div>
            <Label>Kode Universitas</Label>
            <Input type="text" value={data.kode_universitas} onChange={e => setData('kode_universitas', e.target.value)} placeholder="Masukkan kode universitas" />
            {errors.kode_universitas && <p className="text-red-500 text-xs">{errors.kode_universitas}</p>}
          </div>
          <div>
            <Label>Kode Perguruan Tinggi</Label>
            <Input type="text" value={data.kode_perguruan_tinggi} onChange={e => setData('kode_perguruan_tinggi', e.target.value)} placeholder="Masukkan kode perguruan tinggi" />
            {errors.kode_perguruan_tinggi && <p className="text-red-500 text-xs">{errors.kode_perguruan_tinggi}</p>}
          </div>
          <div>
            <Label>Nama Universitas</Label>
            <Input type="text" value={data.name} onChange={e => setData('name', e.target.value)} placeholder="Masukkan nama universitas" />
            {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
          </div>
          <div>
            <Label>Yayasan</Label>
            <Input type="text" value={data.yayasan} onChange={e => setData('yayasan', e.target.value)} placeholder="Masukkan nama yayasan" />
            {errors.yayasan && <p className="text-red-500 text-xs">{errors.yayasan}</p>}
          </div>
          <div>
            <Label>Tanggal Berdiri</Label>
            <DatePicker date={data.tanggal_berdiri} setDate={(e: string) => setData('tanggal_berdiri', e)} label="Pilih tanggal Berdiri"/>
            {errors.tanggal_berdiri && <p className="text-red-500 text-xs">{errors.tanggal_berdiri}</p>}
          </div>
          <div>
            <Label>Alamat</Label>
            <Textarea value={data.alamat} onChange={e => setData('alamat', e.target.value)} placeholder='Masukkan alamat'/>
            {errors.alamat && <p className="text-red-500 text-xs">{errors.alamat}</p>}
          </div>
          <div>
            <Label>Kota</Label>
            <Input type="text" value={data.kota} onChange={e => setData('kota', e.target.value)} placeholder="Masukkan kota universitas" />
            {errors.kota && <p className="text-red-500 text-xs">{errors.kota}</p>}
          </div>
          <div>
            <Label>Kode Pos</Label>
            <Input type="text" value={data.kode_pos} onChange={e => setData('kode_pos', e.target.value)} placeholder="Masukkan kode pos universitas" />
            {errors.kode_pos && <p className="text-red-500 text-xs">{errors.kode_pos}</p>}
          </div>
          <div>
            <Label>Telephone</Label>
            <Input type="text" value={data.phone} onChange={e => setData('phone', e.target.value)} placeholder="Masukkan telepon universitas" />
            {errors.phone && <p className="text-red-500 text-xs">{errors.phone}</p>}
          </div>
          <div>
            <Label>Fax</Label>
            <Input type="text" value={data.fax} onChange={e => setData('fax', e.target.value)} placeholder="Masukkan fax universitas" />
            {errors.fax && <p className="text-red-500 text-xs">{errors.fax}</p>}
          </div>
          <div>
            <Label>Email</Label>
            <Input type="email" value={data.email} onChange={e => setData('email', e.target.value)} placeholder="Masukkan email universitas" />
            {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
          </div>
          <div>
            <Label>Website</Label>
            <Input type="text" value={data.website} onChange={e => setData('website', e.target.value)} placeholder="Masukkan website universitas" />
            {errors.website && <p className="text-red-500 text-xs">{errors.website}</p>}
          </div>
          <div>
            <Label>No Akta</Label>
            <Input type="text" value={data.no_akta} onChange={e => setData('no_akta', e.target.value)} placeholder="Masukkan no akta universitas" />
            {errors.no_akta && <p className="text-red-500 text-xs">{errors.no_akta}</p>}
          </div>
          <div>
            <Label>Tanggal Akta</Label>
            <DatePicker date={data.tanggal_akta} setDate={(e: string) => setData('tanggal_akta', e)} label="Pilih tanggal Akta"/>
            {errors.tanggal_akta && <p className="text-red-500 text-xs">{errors.tanggal_akta}</p>}
          </div>
          <div>
            <Label>No Pengesahan</Label>
            <Input type="text" value={data.no_pengesahan} onChange={e => setData('no_pengesahan', e.target.value)} placeholder="Masukkan no pengesahan universitas" />
            {errors.no_pengesahan && <p className="text-red-500 text-xs">{errors.no_pengesahan}</p>}
          </div>
          <div>
            <Label>Tanggal Pengesahan</Label>
            <DatePicker date={data.tanggal_pengesahan} setDate={(e: string) => setData('tanggal_pengesahan', e)} label="Pilih tanggal Pengesahan"/>
            {errors.tanggal_pengesahan && <p className="text-red-500 text-xs">{errors.tanggal_pengesahan}</p>}
          </div>
          <div>
            <Label>Logo</Label>
            <Input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
            />
            {errors.logo && <p className="text-red-500 text-xs">{errors.logo}</p>}
          </div>
          <div className="mb-4 flex flex-col gap-2">
            <Label>Status</Label>
            <Switch
              checked={data.status === 'aktif'}
              onCheckedChange={checked => setData('status', checked ? 'aktif' : 'nonaktif')}
            />
            {errors.status && <p className="text-red-500 text-xs">{errors.status}</p>}
          </div>
          <div className="flex items-center gap-2">
            <Button variant="danger" asChild>
              <Link href='/dashboard/master-data/identitas/universitas'><ArrowLeft/> Kembali</Link>
            </Button>
            <Button variant="default" type="submit" disabled={processing}>
              {processing ? <LoaderCircle className="animate-spin" /> : <Save /> } Simpan Data
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}