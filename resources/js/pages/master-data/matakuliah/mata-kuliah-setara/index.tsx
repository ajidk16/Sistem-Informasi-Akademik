import React from 'react';
import { useTranslation } from 'react-i18next';
import KurikulumTabTemplate from '@/components/templates/KurikulumTabTemplate';

export default function MataKuliahSetaraIndex() {
  const { t } = useTranslation();

  return (
    <KurikulumTabTemplate
      title={t('master_data.kurikulum.mata_kuliah_setara', 'Mata Kuliah Setara')}
      routeName="master-data.matakuliah.mata-kuliah-setara.index"
    />
  );
}
