import React from "react";
import { Head, useForm, usePage, Link } from "@inertiajs/react";
import AppLayout from "@/layouts/app-layout";
import { UniversitasFormData } from "@/types/master-data/universitas";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { PageProps } from '@/types'
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import DatePicker from '@/components/ui/date-picker';
import { ArrowLeft, LoaderCircle, Save } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from "@/components/ui/switch";
import { showSwal } from "@/utils/swal";
import { Header } from "@/components/header";
import IdentitasTabs from '../IdentitasTabs';

interface EditProps extends PageProps {
    universitas: UniversitasFormData;
}

// Tambahkan index signature agar bisa dynamic key


export default function Edit() {
  const { universitas } = usePage<EditProps>().props;
  const { data, setData, post, processing, errors, reset } = useForm<UniversitasFormData>({
    kode_universitas: universitas.kode_universitas || '',
    kode_perguruan_tinggi: universitas.kode_perguruan_tinggi || '',
    name: universitas.name || '',
    yayasan: universitas.yayasan || '',
    tanggal_berdiri: universitas.tanggal_berdiri || '',
    alamat: universitas.alamat || '',
    kota: universitas.kota || '',
    kode_pos: universitas.kode_pos || '',
    phone: universitas.phone || '',
    fax: universitas.fax || '',
    email: universitas.email || '',
    website: universitas.website || '',
    no_akta: universitas.no_akta || '',
    tanggal_akta: universitas.tanggal_akta || '',
    no_pengesahan: universitas.no_pengesahan || '',
    tanggal_pengesahan: universitas.tanggal_pengesahan || '',
    logo: null,
    status: universitas.status || 'aktif',
     _method: 'put'
  });
  const [preview, setPreview] = React.useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files.length > 0 ? e.target.files[0] : null;
    setData('logo', file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
    }
  }

      const updateData = (e: React.FormEvent<HTMLFormElement>) => {
          e.preventDefault();

         post(route('master-data.identitas.universitas.update', universitas.id), {
              forceFormData: true,
              onSuccess: () => {
                  showSwal({
                          title: "Success!",
                          text: "Data Update successfully!",
                          icon: "success",
                          showConfirmButton: false,
                          timer: 1500,
                      });
                    reset();
              },
          });
      }



  return (
    <>
      <Head title="Edit Universitas" />
      <div className="w-full">

            <Header title="Edit Universitas" subtitle="Isi data universitas dengan lengkap dan benar." />
            <div className="border-b border-gray-200 p-6 mb-4">
                <IdentitasTabs active={route().current() || ''} />
            </div>
            <div className="w-full">
                <div className="p-6">
                    <Card>
                    <CardHeader>
                        <CardTitle>Edit Universitas</CardTitle>
                        <CardDescription>Form ini digunakan untuk mengubah data universitas</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={updateData} className="space-y-4">
                        <div>
                            <Label>Kode Universitas</Label>
                            <Input type="text" value={data.kode_universitas || ''} onChange={e => setData('kode_universitas', e.target.value)} placeholder="Masukkan kode universitas" />
                            {errors.kode_universitas && <p className="text-red-500 text-xs">{errors.kode_universitas}</p>}
                        </div>
                        <div>
                            <Label>Kode Perguruan Tinggi</Label>
                            <Input type="text" value={data.kode_perguruan_tinggi || ''} onChange={e => setData('kode_perguruan_tinggi', e.target.value)} placeholder="Masukkan kode universitas" />
                            {errors.kode_perguruan_tinggi && <p className="text-red-500 text-xs">{errors.kode_perguruan_tinggi}</p>}
                        </div>
                        <div>
                            <Label>Nama Universitas</Label>
                            <Input type="text" value={data.name || ''} onChange={e => setData('name', e.target.value)} placeholder="Masukkan nama universitas" />
                            {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
                        </div>
                        <div>
                            <Label>Yayasan</Label>
                            <Input type="text" value={data.yayasan || ''} onChange={e => setData('yayasan', e.target.value)} placeholder="Masukkan nama yayasan" />
                            {errors.yayasan && <p className="text-red-500 text-xs">{errors.yayasan}</p>}
                        </div>
                        <div>
                            <Label>Tanggal Berdiri</Label>
                            <DatePicker date={data.tanggal_berdiri || ''} setDate={(e: string) => setData('tanggal_berdiri', e)} label="Pilih tanggal Berdiri"/>
                            <p className="text-red-500 text-xs">{errors.tanggal_berdiri}</p>
                        </div>
                        <div>
                            <Label>Alamat</Label>
                            <Textarea value={data.alamat} onChange={(e) => setData('alamat', e.target.value)} placeholder='Masukkan alamat'/>
                            {errors.alamat && <p className="text-red-500 text-xs">{errors.alamat}</p>}
                        </div>
                        <div>
                            <Label>Kota</Label>
                            <Input type="text" value={data.kota || ''} onChange={e => setData('kota', e.target.value)} placeholder="Masukkan kota universitas" />
                            {errors.kota && <p className="text-red-500 text-xs">{errors.kota}</p>}
                        </div>
                        <div>
                            <Label>Kode Pos</Label>
                            <Input type="text" value={data.kode_pos || ''} onChange={e => setData('kode_pos', e.target.value)} placeholder="Masukkan kode_pos universitas" />
                            {errors.kode_pos && <p className="text-red-500 text-xs">{errors.kode_pos}</p>}
                        </div>
                        <div>
                            <Label>Telephone</Label>
                            <Input type="text" value={data.phone || ''} onChange={e => setData('phone', e.target.value)} placeholder="Masukkan phone universitas" />
                            {errors.phone && <p className="text-red-500 text-xs">{errors.phone}</p>}
                        </div>
                        <div>
                            <Label>Fax</Label>
                            <Input type="text" value={data.fax || ''} onChange={e => setData('fax', e.target.value)} placeholder="Masukkan fax universitas" />
                            {errors.fax && <p className="text-red-500 text-xs">{errors.fax}</p>}
                        </div>
                        <div>
                            <Label>Email</Label>
                            <Input type="email" value={data.email || ''} onChange={e => setData('email', e.target.value)} placeholder="Masukkan email universitas" />
                            {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
                        </div>
                        <div>
                            <Label>Website</Label>
                            <Input type="text" value={data.website || ''} onChange={e => setData('website', e.target.value)} placeholder="Masukkan website universitas" />
                            {errors.website && <p className="text-red-500 text-xs">{errors.website}</p>}
                        </div>
                        <div>
                            <Label>No Akta</Label>
                            <Input type="text" value={data.no_akta || ''} onChange={e => setData('no_akta', e.target.value)} placeholder="Masukkan no_akta universitas" />
                            {errors.no_akta && <p className="text-red-500 text-xs">{errors.no_akta}</p>}
                        </div>
                        <div>
                            <Label>Tanggal Akta</Label>
                            <DatePicker date={data.tanggal_akta || ''} setDate={(e: string) => setData('tanggal_akta', e)} label="Pilih tanggal Akta"/>
                            <p className="text-red-500 text-xs">{errors.tanggal_akta}</p>
                        </div>
                        <div>
                            <Label>No Pengesahan</Label>
                            <Input type="text" value={data.no_pengesahan || ''} onChange={e => setData('no_pengesahan', e.target.value)} placeholder="Masukkan no_pengesahan universitas" />
                            {errors.no_pengesahan && <p className="text-red-500 text-xs">{errors.no_pengesahan}</p>}
                        </div>
                        {/* Logo */}
                        <div>
                            <Label>Logo</Label>
                            <Input
                            type="file"
                            accept="image/*"
                             onChange={handleFileChange}
                            />
                            {typeof errors === 'object' && errors !== null && 'logo' in errors && (
                              <p className="text-red-500 text-xs">{(errors as Record<string, string>).logo}</p>
                            )}
                            {preview ? (
                              <div className="mt-2">
                                <img src={preview} alt="Preview Logo" className="h-16" />
                                <p className="text-xs text-gray-500">Preview logo baru</p>
                              </div>
                            ) : universitas.logo && (
                              <div className="mt-2">
                                <img src={"/storage/" + universitas.logo} alt="Logo" className="h-16" />
                                <p className="text-xs text-gray-500">Logo saat ini</p>
                              </div>
                            )}
                        </div>
                        <div className="mb-4 flex flex-col gap-2">
                            <Label>Status </Label>
                            <Switch
                            checked={data.status === 'aktif'}
                            onCheckedChange={checked => setData('status', checked ? 'aktif' : 'nonaktif')}
                            />
                            <p className="text-red-500 text-xs">{errors.status}</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="danger" asChild>
                            <Link href={route('master-data.identitas.universitas.index')}><ArrowLeft/> Kembali</Link>
                            </Button>
                            <Button variant="default" type="submit" disabled={processing}>
                            {processing ? <LoaderCircle className="animate-spin" /> : <Save /> } Simpan Perubahan
                            </Button>
                        </div>
                        </form>
                    </CardContent>
                    </Card>
                </div>
            </div>

      </div>
    </>
  );
}

Edit.layout = (page: React.ReactNode) => <AppLayout children={page} />;
