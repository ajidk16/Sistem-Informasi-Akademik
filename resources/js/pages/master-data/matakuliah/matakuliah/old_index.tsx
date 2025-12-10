import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import AppLayout from "@/layouts/app-layout";
import { Header } from "@/components/header";
import { Button } from '@/components/ui/button';
import { PlusCircle, Edit, ChevronDown, ChevronUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import KurikulumTabs from '../kurikulumTabs';

// Dummy data untuk mata kuliah per semester
const dummyMataKuliah = {
  1: [
    { id: 1, kode: 'MKK BIDI 002', nama: 'Bahasa Inggris', singkatan: 'B.ING', sks: 2, prasyarat: [] },
    { id: 2, kode: 'MKK BD-DIV 002', nama: 'Desain Grafis', singkatan: 'DG', sks: 3, prasyarat: ['Wajib Lulus'] },
    { id: 3, kode: 'MKK BD-DIV 005', nama: 'IT Dasar', singkatan: 'ITD', sks: 2, prasyarat: ['Wajib Lulus'] },
    { id: 4, kode: 'MKK BIDI 003', nama: 'Pancasila', singkatan: 'PAN', sks: 2, prasyarat: ['Wajib Lulus'] },
    { id: 5, kode: 'MKK BIDI 001', nama: 'Pendidikan Agama', singkatan: 'PAG', sks: 2, prasyarat: ['Wajib Lulus'] },
    { id: 6, kode: 'MKK BIDI 005', nama: 'Pengantar Entrepreneurship', singkatan: 'PEN', sks: 3, prasyarat: ['Wajib Lulus'] },
  ],
  2: [
    { id: 7, kode: 'MKK BIDI 004', nama: 'Bahasa Indonesia', singkatan: 'B.IND', sks: 2, prasyarat: ['Wajib Lulus'] },
    { id: 8, kode: 'MKU 004', nama: 'Bahasa Inggris Bisnis Lanjutan', singkatan: 'B.ING2', sks: 2, prasyarat: ['Wajib Lulus'] },
    { id: 9, kode: 'MKK BD-DIV 011', nama: 'Desain Website', singkatan: 'DW', sks: 2, prasyarat: ['Wajib Lulus'] },
    { id: 10, kode: 'MKK BIDI 017', nama: 'Konten Organik Pemasaran', singkatan: 'KOP', sks: 3, prasyarat: ['Wajib Lulus'] },
    { id: 11, kode: 'MKK BIDI 033', nama: 'Pemasaran Digital Fundamental', singkatan: 'PDF', sks: 3, prasyarat: ['Wajib Lulus'] },
    { id: 12, kode: 'MKK BIDI 009', nama: 'Pemasaran Email', singkatan: 'PE', sks: 3, prasyarat: ['Wajib Lulus'] },
    { id: 13, kode: 'MKK BIDI 008', nama: 'Pengantar Akuntansi Bisnis', singkatan: 'AKBIS', sks: 2, prasyarat: ['Wajib Lulus'] },
    { id: 14, kode: 'MKK BD-DIV 010', nama: 'Perencanaan Bisnis & Implementasi', singkatan: 'PBI', sks: 3, prasyarat: ['Wajib Lulus'] },
  ],
  3: [
    { id: 15, kode: 'MKK BIDI 006', nama: 'Statistik Bisnis', singkatan: 'SB', sks: 3, prasyarat: ['Wajib Lulus'] },
    { id: 16, kode: 'MKK BD-DIV 012', nama: 'Manajemen Proyek Digital', singkatan: 'MPD', sks: 3, prasyarat: ['Wajib Lulus'] },
    { id: 17, kode: 'MKK BIDI 018', nama: 'E-Commerce', singkatan: 'EC', sks: 3, prasyarat: ['Wajib Lulus'] },
    { id: 18, kode: 'MKK BIDI 019', nama: 'Digital Marketing Analytics', singkatan: 'DMA', sks: 3, prasyarat: ['Wajib Lulus'] },
    { id: 19, kode: 'MKK BD-DIV 013', nama: 'UI/UX Design', singkatan: 'UIUX', sks: 3, prasyarat: ['Wajib Lulus'] },
  ],
  4: [
    { id: 20, kode: 'MKK BIDI 020', nama: 'Social Media Marketing', singkatan: 'SMM', sks: 3, prasyarat: ['Wajib Lulus'] },
    { id: 21, kode: 'MKK BD-DIV 014', nama: 'Content Strategy', singkatan: 'CS', sks: 3, prasyarat: ['Wajib Lulus'] },
    { id: 22, kode: 'MKK BIDI 021', nama: 'Marketing Automation', singkatan: 'MA', sks: 3, prasyarat: ['Wajib Lulus'] },
    { id: 23, kode: 'MKK BIDI 022', nama: 'Customer Relationship Management', singkatan: 'CRM', sks: 3, prasyarat: ['Wajib Lulus'] },
    { id: 24, kode: 'MKK BD-DIV 015', nama: 'Digital Advertising', singkatan: 'DA', sks: 3, prasyarat: ['Wajib Lulus'] },
  ],
  5: [
    { id: 25, kode: 'MKK BIDI 023', nama: 'Brand Management Digital', singkatan: 'BMD', sks: 3, prasyarat: ['Wajib Lulus'] },
    { id: 26, kode: 'MKK BD-DIV 016', nama: 'Mobile Marketing', singkatan: 'MM', sks: 3, prasyarat: ['Wajib Lulus'] },
    { id: 27, kode: 'MKK BIDI 024', nama: 'Influencer Marketing', singkatan: 'IM', sks: 3, prasyarat: ['Wajib Lulus'] },
    { id: 28, kode: 'MKK BIDI 025', nama: 'Marketing Psychology', singkatan: 'MP', sks: 3, prasyarat: ['Wajib Lulus'] },
  ],
  6: [
    { id: 29, kode: 'MKK BIDI 026', nama: 'Digital Strategy', singkatan: 'DS', sks: 3, prasyarat: ['Wajib Lulus'] },
    { id: 30, kode: 'MKK BD-DIV 017', nama: 'Growth Hacking', singkatan: 'GH', sks: 3, prasyarat: ['Wajib Lulus'] },
    { id: 31, kode: 'MKK BIDI 027', nama: 'Marketing ROI & KPI', singkatan: 'MRK', sks: 3, prasyarat: ['Wajib Lulus'] },
    { id: 32, kode: 'MKK BIDI 028', nama: 'International Digital Marketing', singkatan: 'IDM', sks: 3, prasyarat: ['Wajib Lulus'] },
  ],
  7: [
    { id: 33, kode: 'MKK BIDI 029', nama: 'Praktik Kerja Lapangan', singkatan: 'PKL', sks: 4, prasyarat: ['Wajib Lulus'] },
    { id: 34, kode: 'MKK BD-DIV 018', nama: 'Seminar Proposal', singkatan: 'SP', sks: 2, prasyarat: ['Wajib Lulus'] },
    { id: 35, kode: 'MKK BIDI 030', nama: 'Metodologi Penelitian', singkatan: 'MP', sks: 3, prasyarat: ['Wajib Lulus'] },
  ],
  8: [
    { id: 36, kode: 'MKK BIDI 031', nama: 'Tugas Akhir', singkatan: 'TA', sks: 6, prasyarat: ['Wajib Lulus'] },
    { id: 37, kode: 'MKK BD-DIV 019', nama: 'Kuliah Kerja Nyata', singkatan: 'KKN', sks: 2, prasyarat: ['Wajib Lulus'] },
  ]
};

export default function Index() {
  const { t } = useTranslation();
  const [collapsedSesi, setCollapsedSesi] = useState<number[]>([]);

  const toggleSesi = (sesi: number) => {
    setCollapsedSesi(prev =>
      prev.includes(sesi)
        ? prev.filter(s => s !== sesi)
        : [...prev, sesi]
    );
  };

  const getTotalSKSForSesi = (sesi: number) => {
    return dummyMataKuliah[sesi as keyof typeof dummyMataKuliah]?.reduce((total, mk) => total + mk.sks, 0) || 0;
  };

  const getTotalMKForSesi = (sesi: number) => {
    return dummyMataKuliah[sesi as keyof typeof dummyMataKuliah]?.length || 0;
  };

  return (
    <>
      <Head title={t('master_data.mata_kuliah.title', 'Mata Kuliah')} />
      <div className="w-full">
        <Header
          title={t('master_data.mata_kuliah.title', 'Mata Kuliah')}
          subtitle={t('master_data.mata_kuliah.subtitle', 'Halaman ini digunakan untuk mengelola data mata kuliah.')}
        >
          <Button variant='outline'>
            <PlusCircle className="size-4"/>
            <span className="hidden sm:inline-flex">
              {t('master_data.mata_kuliah.add_button', 'Tambah Mata Kuliah')}
            </span>
          </Button>
        </Header>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-6">
          <KurikulumTabs active={route().current() || ''} />
        </div>

        <div className="w-full p-6">
          {/* Display mata kuliah by semester in sequential pairs */}
          <div className="space-y-6">
            {/* Sesi 1-2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {[1, 2].map((sesi) => {
                const isCollapsed = collapsedSesi.includes(sesi);
                const mataKuliahList = dummyMataKuliah[sesi as keyof typeof dummyMataKuliah] || [];
                const totalSKS = getTotalSKSForSesi(sesi);
                const totalMK = getTotalMKForSesi(sesi);

                return (
                  <Card key={sesi} className="w-full">
                    <CardHeader
                      className="cursor-pointer bg-green-600 text-white hover:bg-green-700 transition-colors"
                      onClick={() => toggleSesi(sesi)}
                    >
                      <div className="flex justify-between items-center">
                        <CardTitle className="text-lg font-semibold">
                          Sesi {sesi}
                        </CardTitle>
                        <div className="flex items-center gap-4">
                          <span className="text-sm">
                            {totalMK} Mata Kuliah, {totalSKS} SKS
                          </span>
                          {isCollapsed ? (
                            <ChevronDown className="h-5 w-5" />
                          ) : (
                            <ChevronUp className="h-5 w-5" />
                          )}
                        </div>
                      </div>
                    </CardHeader>

                    {!isCollapsed && (
                      <CardContent className="p-0">
                        <div className="overflow-x-auto">
                          <table className="w-full">
                            <thead className="bg-gray-50 border-b">
                              <tr>
                                <th className="px-2 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-8">
                                  #
                                </th>
                                <th className="px-2 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Kode
                                </th>
                                <th className="px-2 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Nama
                                </th>
                                <th className="px-2 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Singkatan
                                </th>
                                <th className="px-2 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider w-12">
                                  SKS
                                </th>
                                <th className="px-2 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider w-16">
                                  Pras
                                </th>
                              </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                              {mataKuliahList.map((mk) => (
                                <tr key={mk.id} className="hover:bg-gray-50">
                                  <td className="px-2 py-3">
                                    <Button
                                      size="sm"
                                      className="bg-yellow-400 hover:bg-yellow-500 text-white h-6 w-6 p-0"
                                    >
                                      <Edit className="h-3 w-3" />
                                    </Button>
                                  </td>
                                  <td className="px-2 py-3 text-xs font-medium text-gray-900">
                                    {mk.kode}
                                  </td>
                                  <td className="px-2 py-3 text-xs text-gray-900">
                                    {mk.nama}
                                    {mk.prasyarat.length > 0 && (
                                      <div className="flex flex-wrap gap-1 mt-1">
                                        {mk.prasyarat.map((pras, idx) => (
                                          <Badge
                                            key={idx}
                                            variant="secondary"
                                            className="text-xs"
                                          >
                                            {pras}
                                          </Badge>
                                        ))}
                                      </div>
                                    )}
                                  </td>
                                  <td className="px-2 py-3 text-xs text-gray-900">
                                    {mk.singkatan}
                                  </td>
                                  <td className="px-2 py-3 text-xs text-center text-gray-900">
                                    {mk.sks}
                                  </td>
                                  <td className="px-2 py-3 text-center">
                                    <Button
                                      size="sm"
                                      className="bg-yellow-400 hover:bg-yellow-500 text-white h-6 w-6 p-0"
                                    >
                                      <Edit className="h-3 w-3" />
                                    </Button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </CardContent>
                    )}
                  </Card>
                );
              })}
            </div>

            {/* Sesi 3-4 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {[3, 4].map((sesi) => {
                const isCollapsed = collapsedSesi.includes(sesi);
                const mataKuliahList = dummyMataKuliah[sesi as keyof typeof dummyMataKuliah] || [];
                const totalSKS = getTotalSKSForSesi(sesi);
                const totalMK = getTotalMKForSesi(sesi);

                return (
                  <Card key={sesi} className="w-full">
                    <CardHeader
                      className="cursor-pointer bg-green-600 text-white hover:bg-green-700 transition-colors"
                      onClick={() => toggleSesi(sesi)}
                    >
                      <div className="flex justify-between items-center">
                        <CardTitle className="text-lg font-semibold">
                          Sesi {sesi}
                        </CardTitle>
                        <div className="flex items-center gap-4">
                          <span className="text-sm">
                            {totalMK} Mata Kuliah, {totalSKS} SKS
                          </span>
                          {isCollapsed ? (
                            <ChevronDown className="h-5 w-5" />
                          ) : (
                            <ChevronUp className="h-5 w-5" />
                          )}
                        </div>
                      </div>
                    </CardHeader>

                    {!isCollapsed && (
                      <CardContent className="p-0">
                        <div className="overflow-x-auto">
                          <table className="w-full">
                            <thead className="bg-gray-50 border-b">
                              <tr>
                                <th className="px-2 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-8">
                                  #
                                </th>
                                <th className="px-2 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Kode
                                </th>
                                <th className="px-2 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Nama
                                </th>
                                <th className="px-2 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Singkatan
                                </th>
                                <th className="px-2 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider w-12">
                                  SKS
                                </th>
                                <th className="px-2 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider w-16">
                                  Pras
                                </th>
                              </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                              {mataKuliahList.map((mk) => (
                                <tr key={mk.id} className="hover:bg-gray-50">
                                  <td className="px-2 py-3">
                                    <Button
                                      size="sm"
                                      className="bg-yellow-400 hover:bg-yellow-500 text-white h-6 w-6 p-0"
                                    >
                                      <Edit className="h-3 w-3" />
                                    </Button>
                                  </td>
                                  <td className="px-2 py-3 text-xs font-medium text-gray-900">
                                    {mk.kode}
                                  </td>
                                  <td className="px-2 py-3 text-xs text-gray-900">
                                    {mk.nama}
                                    {mk.prasyarat.length > 0 && (
                                      <div className="flex flex-wrap gap-1 mt-1">
                                        {mk.prasyarat.map((pras, idx) => (
                                          <Badge
                                            key={idx}
                                            variant="secondary"
                                            className="text-xs"
                                          >
                                            {pras}
                                          </Badge>
                                        ))}
                                      </div>
                                    )}
                                  </td>
                                  <td className="px-2 py-3 text-xs text-gray-900">
                                    {mk.singkatan}
                                  </td>
                                  <td className="px-2 py-3 text-xs text-center text-gray-900">
                                    {mk.sks}
                                  </td>
                                  <td className="px-2 py-3 text-center">
                                    <Button
                                      size="sm"
                                      className="bg-yellow-400 hover:bg-yellow-500 text-white h-6 w-6 p-0"
                                    >
                                      <Edit className="h-3 w-3" />
                                    </Button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </CardContent>
                    )}
                  </Card>
                );
              })}
            </div>

            {/* Sesi 5-6 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {[5, 6].map((sesi) => {
                const isCollapsed = collapsedSesi.includes(sesi);
                const mataKuliahList = dummyMataKuliah[sesi as keyof typeof dummyMataKuliah] || [];
                const totalSKS = getTotalSKSForSesi(sesi);
                const totalMK = getTotalMKForSesi(sesi);

                return (
                  <Card key={sesi} className="w-full">
                    <CardHeader
                      className="cursor-pointer bg-green-600 text-white hover:bg-green-700 transition-colors"
                      onClick={() => toggleSesi(sesi)}
                    >
                      <div className="flex justify-between items-center">
                        <CardTitle className="text-lg font-semibold">
                          Sesi {sesi}
                        </CardTitle>
                        <div className="flex items-center gap-4">
                          <span className="text-sm">
                            {totalMK} Mata Kuliah, {totalSKS} SKS
                          </span>
                          {isCollapsed ? (
                            <ChevronDown className="h-5 w-5" />
                          ) : (
                            <ChevronUp className="h-5 w-5" />
                          )}
                        </div>
                      </div>
                    </CardHeader>

                    {!isCollapsed && (
                      <CardContent className="p-0">
                        <div className="overflow-x-auto">
                          <table className="w-full">
                            <thead className="bg-gray-50 border-b">
                              <tr>
                                <th className="px-2 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-8">
                                  #
                                </th>
                                <th className="px-2 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Kode
                                </th>
                                <th className="px-2 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Nama
                                </th>
                                <th className="px-2 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Singkatan
                                </th>
                                <th className="px-2 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider w-12">
                                  SKS
                                </th>
                                <th className="px-2 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider w-16">
                                  Pras
                                </th>
                              </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                              {mataKuliahList.map((mk) => (
                                <tr key={mk.id} className="hover:bg-gray-50">
                                  <td className="px-2 py-3">
                                    <Button
                                      size="sm"
                                      className="bg-yellow-400 hover:bg-yellow-500 text-white h-6 w-6 p-0"
                                    >
                                      <Edit className="h-3 w-3" />
                                    </Button>
                                  </td>
                                  <td className="px-2 py-3 text-xs font-medium text-gray-900">
                                    {mk.kode}
                                  </td>
                                  <td className="px-2 py-3 text-xs text-gray-900">
                                    {mk.nama}
                                    {mk.prasyarat.length > 0 && (
                                      <div className="flex flex-wrap gap-1 mt-1">
                                        {mk.prasyarat.map((pras, idx) => (
                                          <Badge
                                            key={idx}
                                            variant="secondary"
                                            className="text-xs"
                                          >
                                            {pras}
                                          </Badge>
                                        ))}
                                      </div>
                                    )}
                                  </td>
                                  <td className="px-2 py-3 text-xs text-gray-900">
                                    {mk.singkatan}
                                  </td>
                                  <td className="px-2 py-3 text-xs text-center text-gray-900">
                                    {mk.sks}
                                  </td>
                                  <td className="px-2 py-3 text-center">
                                    <Button
                                      size="sm"
                                      className="bg-yellow-400 hover:bg-yellow-500 text-white h-6 w-6 p-0"
                                    >
                                      <Edit className="h-3 w-3" />
                                    </Button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </CardContent>
                    )}
                  </Card>
                );
              })}
            </div>

            {/* Sesi 7-8 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {[7, 8].map((sesi) => {
                const isCollapsed = collapsedSesi.includes(sesi);
                const mataKuliahList = dummyMataKuliah[sesi as keyof typeof dummyMataKuliah] || [];
                const totalSKS = getTotalSKSForSesi(sesi);
                const totalMK = getTotalMKForSesi(sesi);

                return (
                  <Card key={sesi} className="w-full">
                    <CardHeader
                      className="cursor-pointer bg-green-600 text-white hover:bg-green-700 transition-colors"
                      onClick={() => toggleSesi(sesi)}
                    >
                      <div className="flex justify-between items-center">
                        <CardTitle className="text-lg font-semibold">
                          Sesi {sesi}
                        </CardTitle>
                        <div className="flex items-center gap-4">
                          <span className="text-sm">
                            {totalMK} Mata Kuliah, {totalSKS} SKS
                          </span>
                          {isCollapsed ? (
                            <ChevronDown className="h-5 w-5" />
                          ) : (
                            <ChevronUp className="h-5 w-5" />
                          )}
                        </div>
                      </div>
                    </CardHeader>

                    {!isCollapsed && (
                      <CardContent className="p-0">
                        <div className="overflow-x-auto">
                          <table className="w-full">
                            <thead className="bg-gray-50 border-b">
                              <tr>
                                <th className="px-2 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-8">
                                  #
                                </th>
                                <th className="px-2 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Kode
                                </th>
                                <th className="px-2 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Nama
                                </th>
                                <th className="px-2 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Singkatan
                                </th>
                                <th className="px-2 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider w-12">
                                  SKS
                                </th>
                                <th className="px-2 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider w-16">
                                  Pras
                                </th>
                              </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                              {mataKuliahList.map((mk) => (
                                <tr key={mk.id} className="hover:bg-gray-50">
                                  <td className="px-2 py-3">
                                    <Button
                                      size="sm"
                                      className="bg-yellow-400 hover:bg-yellow-500 text-white h-6 w-6 p-0"
                                    >
                                      <Edit className="h-3 w-3" />
                                    </Button>
                                  </td>
                                  <td className="px-2 py-3 text-xs font-medium text-gray-900">
                                    {mk.kode}
                                  </td>
                                  <td className="px-2 py-3 text-xs text-gray-900">
                                    {mk.nama}
                                    {mk.prasyarat.length > 0 && (
                                      <div className="flex flex-wrap gap-1 mt-1">
                                        {mk.prasyarat.map((pras, idx) => (
                                          <Badge
                                            key={idx}
                                            variant="secondary"
                                            className="text-xs"
                                          >
                                            {pras}
                                          </Badge>
                                        ))}
                                      </div>
                                    )}
                                  </td>
                                  <td className="px-2 py-3 text-xs text-gray-900">
                                    {mk.singkatan}
                                  </td>
                                  <td className="px-2 py-3 text-xs text-center text-gray-900">
                                    {mk.sks}
                                  </td>
                                  <td className="px-2 py-3 text-center">
                                    <Button
                                      size="sm"
                                      className="bg-yellow-400 hover:bg-yellow-500 text-white h-6 w-6 p-0"
                                    >
                                      <Edit className="h-3 w-3" />
                                    </Button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </CardContent>
                    )}
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;

