import React from 'react';
import { useTranslation } from 'react-i18next';
import KurikulumTabTemplate from '@/components/templates/KurikulumTabTemplate';
import AppLayout from "@/layouts/app-layout";

export default function Index() {
  const { t } = useTranslation();

  return (
    <KurikulumTabTemplate
      title={t('master_data.kurikulum.mata_kuliah_kompetensi', 'Mata Kuliah Kompetensi')}
      routeName="master-data.matakuliah.mata-kuliah-kompetensi.index"
    />
  );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;

