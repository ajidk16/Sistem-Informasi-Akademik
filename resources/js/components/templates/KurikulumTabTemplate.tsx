import React from 'react';
import { Head } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import AppLayout from '@/layouts/app-layout';
import { Header } from '@/components/header';
import KurikulumTabs from '@/pages/master-data/matakuliah/kurikulumTabs';

interface KurikulumTabTemplateProps {
  title: string;
  routeName: string;
  children?: React.ReactNode;
}

function KurikulumTabTemplate({ title, routeName, children }: KurikulumTabTemplateProps) {
  const { t } = useTranslation();

  return (
    <>
      <Head title={`${t('master_data.kurikulum.title')} - ${title}`} />
      <div className="w-full">
        <Header title={`${t('master_data.kurikulum.title')} - ${title}`} subtitle={t('master_data.kurikulum.subtitle')}>
          {/* Add button can go here for individual tabs */}
        </Header>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-6">
          <KurikulumTabs active={routeName} />
        </div>

        <div className="w-full">
          <div className="p-6">
            {children || (
              <div className="text-center py-12">
                <div className="text-6xl text-gray-300 mb-4">🚧</div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {title} - Under Development
                </h3>
                <p className="text-gray-500">
                  This page is currently under development. Please check back later.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

KurikulumTabTemplate.layout = (page: React.ReactNode) => <AppLayout children={page} />;

export default KurikulumTabTemplate;
