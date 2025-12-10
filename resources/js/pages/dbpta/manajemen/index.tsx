import Tabs from '@/components/shared/tabs';

export const tabs = [
    { name: 'Kegiatan', routes: ['dbpta.manajemen.index'] },
    { name: 'Syarat', routes: ['dbpta.manajemen.syarat.index'] },
    { name: 'Kategori', routes: ['dbpta.manajemen.kategori.index'] },
    { name: 'Statistik Dosen', routes: ['dbpta.manajemen.statistik-dosen.index'] },
    // { name: 'Statistik Nilai', routes: ['dbpta.manajemen.statistik-nilai.index'] },
    { name: 'Penugasan', routes: ['dbpta.manajemen.penugasan.index'] },
    // { name: 'Pengajuan Judul', routes: ['dbpta.manajemen.pengajuan-judul.index'] },
    // { name: 'Mahasiswa', routes: ['dbpta.manajemen.mahasiswa.index'] },
];

const getActiveTab = () => {
    const currentRoute = route().current() || '';
        const activeTab = tabs.find(tab => 
            tab.routes.some(tabRoute => currentRoute.startsWith(tabRoute))
        );
        
        return activeTab ? activeTab.routes[0] : tabs[0].routes[0];
};

const DbptaTabs = () => {
    return <Tabs active={getActiveTab()} tabs={tabs} />;
};

export default DbptaTabs;
