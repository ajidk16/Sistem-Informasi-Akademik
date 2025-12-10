import Tabs from '@/components/shared/tabs';

export const tabs = [
    { name: 'UTS', routes: ['prodi.penjadwalan.uts.index'] },
    { name: 'UAS', routes: ['prodi.penjadwalan.uas.index'] },
];

const getActiveTab = () => {
    const currentRoute = route().current() || '';

    // if (currentRoute.startsWith('prodi.penjadwalan.kegiatan.')) {
    //     return 'prodi.penjadwalan.kegiatan.index';
    // }
    // // Tambahkan pengecekan prefix lain jika perlu
    return currentRoute;
};

const SetupTabs = () => {
    return <Tabs active={getActiveTab()} tabs={tabs} />;
};

export default SetupTabs;
