import Tabs from '@/components/shared/tabs';

export const tabs = [
    { name: 'Klasifikasi', routes: ['tu.surat.klasifikasi.index'] },
    { name: 'Format Surat', routes: ['tu.surat.format.index'] },
    { name: 'Ajukan Surat', routes: ['tu.surat.ajukan.index'] },
    { name: 'Verifikasi', routes: ['tu.surat.verifikasi.index'] },
];

const getActiveTab = () => {
    const currentRoute = route().current() || '';

    if (currentRoute.startsWith('tu.surat.klasifikasi.')) {
        return 'tu.surat.klasifikasi.index';
    }
    return currentRoute;
};

const SuratTabs = () => {
    return <Tabs active={getActiveTab()} tabs={tabs} />;
};

export default SuratTabs;
