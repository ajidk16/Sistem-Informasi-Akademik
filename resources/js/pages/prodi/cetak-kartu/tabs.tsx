import Tabs from '@/components/shared/tabs';

export const tabs = [
    { name: 'UTS', routes: ['prodi.cetak-kartu.uts.index'] },
    { name: 'UAS', routes: ['prodi.cetak-kartu.uas.index'] },
];

const getActiveTab = () => {
    const currentRoute = route().current() || '';

    // if (currentRoute.startsWith('prodi.cetak-kartu.kegiatan.')) {
    //     return 'prodi.cetak-kartu.kegiatan.index';
    // }
    // // Tambahkan pengecekan prefix lain jika perlu
    return currentRoute;
};

const SetupTabs = () => {
    return <Tabs active={getActiveTab()} tabs={tabs} />;
};

export default SetupTabs;
