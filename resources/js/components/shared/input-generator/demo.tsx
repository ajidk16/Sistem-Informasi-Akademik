/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Settings2, Wand2 } from "lucide-react";
import { useState } from "react";
import { FieldConfig, InputGenerator } from ".";
import { Badge } from "@/components/ui/badge";

export default function DynamicInputGeneratorDemo() {
  const [preset, setPreset] = useState<"profile" | "product">("profile");

  const profileFields: FieldConfig[] = [
    {
      name: "fullName",
      label: "Nama Lengkap",
      type: "text",
      placeholder: "cth: Suraji DK",
      required: true,
      minLength: 3,
    },
    {
      name: "email",
      label: "Email",
      type: "email",
      placeholder: "nama@contoh.com",
      required: true,
    },
    {
      name: "age",
      label: "Usia",
      type: "number",
      min: 15,
      max: 90,
      step: 1,
      required: true,
    },
    { name: "birth", label: "Tanggal Lahir", type: "datetime", required: true },
    {
      name: "gender",
      label: "Jenis Kelamin",
      type: "radio",
      options: [
        { label: "Pria", value: "M" },
        { label: "Wanita", value: "F" },
      ],
      required: true,
    },
    {
      name: "bio",
      label: "Bio",
      type: "textarea",
      placeholder: "Ceritakan tentangmu dalam 1-2 kalimat...",
      maxLength: 200,
      colSpan: 2,
    },
    {
      name: "newsletter",
      label: "Newsletter",
      type: "switch",
      hint: "Terima email info & promo",
    },
    { name: "avatar", label: "Foto Profil", type: "file" },
  ];

  const productFields: FieldConfig[] = [
    {
      name: "title",
      label: "Judul Produk",
      type: "text",
      required: true,
      placeholder: "cth: Sandal Hiking Pria",
    },
    {
      name: "price",
      label: "Harga (Rp)",
      type: "number",
      required: true,
      min: 1000,
    },
    {
      name: "category",
      label: "Kategori",
      type: "combobox",
      required: true,
      options: [
        { label: "Sandal", value: "sandal" },
        { label: "Sepatu", value: "sepatu" },
        { label: "Parfum", value: "parfum" },
      ],
    },
    {
      name: "condition",
      label: "Kondisi",
      type: "select",
      options: [
        { label: "Baru", value: "new" },
        { label: "Bekas", value: "used" },
      ],
      required: true,
    },
    {
      name: "stock",
      label: "Stok",
      type: "number",
      min: 0,
      step: 1,
      defaultValue: 10,
    },
    {
      name: "weight",
      label: "Berat (gram)",
      type: "slider",
      min: 50,
      max: 5000,
      step: 50,
      defaultValue: 250,
    },
    {
      name: "isFeatured",
      label: "Featured",
      type: "checkbox",
      hint: "Tampilkan di etalase utama",
    },
    {
      name: "description",
      label: "Deskripsi",
      type: "textarea",
      colSpan: 2,
      maxLength: 500,
    },
  ];

  const [result, setResult] = useState<any | null>(null);

  return (
    <div className="container mx-auto max-w-5xl p-4 md:p-8">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Wand2 className="h-6 w-6" />
          <h1 className="text-2xl font-semibold">Dynamic Input Generator</h1>
        </div>
        <Badge variant="secondary" className="uppercase">
          Shadcn • RHF • Zod
        </Badge>
      </div>

      <Tabs
        value={preset}
        onValueChange={(v) => setPreset(v as any)}
        className="space-y-6"
      >
        <TabsList>
          <TabsTrigger value="profile">Presets: Profile</TabsTrigger>
          <TabsTrigger value="product">Presets: Product</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Form Profil</CardTitle>
              <CardDescription>Contoh preset data pengguna</CardDescription>
            </CardHeader>
            <CardContent>
              <InputGenerator
                fields={profileFields}
                submitLabel="Simpan Profil"
                columns={2}
                onSubmit={async (values) => {
                  await new Promise((r) => setTimeout(r, 600));
                  setResult(values);
                }}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="product" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Form Produk</CardTitle>
              <CardDescription>Contoh preset data produk</CardDescription>
            </CardHeader>
            <CardContent>
              <InputGenerator
                fields={productFields}
                submitLabel="Simpan Produk"
                columns={3}
                onSubmit={async (values) => {
                  await new Promise((r) => setTimeout(r, 600));
                  setResult(values);
                }}
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings2 className="h-5 w-5" />
              Hasil Submit
            </CardTitle>
            <CardDescription>
              Nilai akan tampil di sini setelah klik Simpan.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <pre className="whitespace-pre-wrap rounded-lg border bg-muted/30 p-4 text-sm">
              {JSON.stringify(result ?? { info: "Belum ada hasil" }, null, 2)}
            </pre>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
