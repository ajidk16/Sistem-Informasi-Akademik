import Tabs from '@/components/shared/tabs';

export const tabs = [
    { name: 'gelombang', routes: ['kapmb.setup-pmb.gelombang.index'] },
    { name: 'daftar presenter', routes: ['kapmb.setup-pmb.daftar-presenter.index'] },
    { name: 'sumber informasi', routes: ['kapmb.setup-pmb.sumber-informasi.index'] },
    { name: 'prasyarat formulir', routes: ['kapmb.setup-pmb.prasyarat-formulir.index'] },
    { name: 'formulir pmb', routes: ['kapmb.setup-pmb.formulir-pmb.index'] },
    { name: 'komponen usm', routes: ['kapmb.setup-pmb.komponen-usm.index'] },
    { name: 'prodi usm', routes: ['kapmb.setup-pmb.prodi-usm.index'] },
    { name: 'prodi wawancara', routes: ['kapmb.setup-pmb.prodi-wawancara.index'] },
    { name: 'status awal', routes: ['kapmb.setup-pmb.status-awal.index'] },
    { name: 'pmb grade', routes: ['kapmb.setup-pmb.grades.index'] },
];

const getActiveTab = () => {
    const currentRoute = route().current() || '';
    // Cek prefix untuk gelombang
    if (currentRoute.startsWith('kapmb.setup-pmb.gelombang.')) {
        return 'kapmb.setup-pmb.gelombang.index';
    }
    // Tambahkan pengecekan prefix lain jika perlu
    return currentRoute;
};

const SetupPmbTabs = () => {
    return <Tabs active={getActiveTab()} tabs={tabs} />;
};

export default SetupPmbTabs;
