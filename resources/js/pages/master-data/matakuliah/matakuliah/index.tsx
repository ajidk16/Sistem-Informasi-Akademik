import React, { useState } from "react";
import { Link, usePage, Head } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, Edit, PlusCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Header } from "@/components/header";
import AppLayout from "@/layouts/app-layout";
import { PageProps } from "@/types";
import KurikulumTabs from "../kurikulumTabs";
import { Card,CardHeader,CardTitle,CardContent } from "@/components/ui/card";
import { Matakuliah, MatakuliahLink } from "@/types/master-data/matakuliah/matakuliah";




interface IndexProps extends PageProps {
    
  matakuliah: {
        data: Matakuliah[];
        links: MatakuliahLink[];
        current_page: number;
        per_page: number;
    };

}

type GroupedMK = Record<number, Matakuliah[]>;

export default function Index() {
  const { t } = useTranslation();
  const { matakuliah } = usePage<IndexProps>().props;
  console.log(matakuliah);
  // Group by sesi
  const groupedMK: GroupedMK = matakuliah.data.reduce((acc: GroupedMK, mk) => {
    if (!acc[mk.sesi]) acc[mk.sesi] = [];
    acc[mk.sesi].push(mk);
    return acc;
  }, {});

  const sesiList = Object.keys(groupedMK).map(Number).sort((a, b) => a - b);
  const [collapsedSesi, setCollapsedSesi] = useState<number[]>([]);

  const toggleSesi = (sesi: number) => {
    setCollapsedSesi(prev =>
      prev.includes(sesi)
        ? prev.filter(s => s !== sesi)
        : [...prev, sesi]
    );
  };

  const getTotalSKSForSesi = (sesi: number) => {
    return groupedMK[sesi]?.reduce((total, mk) => {
      return total + (mk.masterMk?.total_sks ?? mk.sks_total ?? 0);
    }, 0) || 0;
  };

  const getTotalMKForSesi = (sesi: number) => groupedMK[sesi]?.length || 0;

  return (
    <>
      <Head title={t('master_data.mata_kuliah.title', 'Mata Kuliah')} />
      <div className="w-full">
        <Header
          title={t('master_data.mata_kuliah.title', 'Mata Kuliah')}
          subtitle={t('master_data.mata_kuliah.subtitle', 'Halaman ini digunakan untuk mengelola data mata kuliah.')}
        >
          <Button asChild variant='outline'>
            <Link href={route('master-data.matakuliah.mata-kuliah.create')}>
              <PlusCircle className="size-4" /> <span className="hidden sm:inline-flex"> {t('master_data.mata_kuliah.add_button', 'Tambah MataKuliah')}</span>
            </Link>
          </Button>
        </Header>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-6">
          <KurikulumTabs active={route().current() || ''} />
        </div>

        <div className="w-full p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {sesiList.map((sesi) => {
              const isCollapsed = collapsedSesi.includes(sesi);
              const mataKuliahList = groupedMK[sesi] || [];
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
                              <th className="px-2 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-8">#</th>
                              <th className="px-2 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kode</th>
                              <th className="px-2 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama</th>
                              <th className="px-2 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Singkatan</th>
                              <th className="px-2 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider w-12">SKS</th>
                           
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {mataKuliahList.map((mk) => (
                              <tr key={mk.id} className="hover:bg-gray-50">
                                <td className="px-2 py-3">
                                <Link href={route('master-data.matakuliah.mata-kuliah.edit', mk.id)}>
                                  <Edit className="h-4 w-4" />
                                </Link>
                                  {/* <Button
                                    size="sm"
                                    className="bg-blue-600 hover:bg-yellow-500 text-white h-6 w-6 p-0"
                                  >
                                    <Edit className="h-3 w-3" />
                                  </Button> */}
                                </td>
                                <td className="px-2 py-3 text-xs font-medium text-gray-900">
                                  {mk.master_mk?.kode }
                                </td>
                                <td className="px-2 py-3 text-xs text-gray-900">
                                  {mk.master_mk?.nama }
                                 
                                </td>
                                <td className="px-2 py-3 text-xs text-gray-900">
                                  {mk.singkatan ??  ""}
                                </td>
                                <td className="px-2 py-3 text-xs text-center text-gray-900">
                                  { mk.sks_total ?? 0}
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
    </>
  );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;