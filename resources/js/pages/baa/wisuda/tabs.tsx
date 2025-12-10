import Tabs from '@/components/shared/tabs';

export const tabs = [
    { name: 'Setup Wisuda', routes: ['baa.wisuda.setup-wisuda.index'] },
    { name: 'Setup Prasyarat', routes: ['baa.wisuda.setup-prasyarat.index'] },
    { name: 'Daftar Wisudawan', routes: ['baa.wisuda.daftar-wisudawan.index'] },
];

const getActiveTab = () => {
    const currentRoute = route().current() || '';
    // Cek prefix untuk gelombang
    if (currentRoute.startsWith('baa.wisuda.setup-wisuda.')) {
        return 'baa.wisuda.setup-wisuda.index';
    }
    if (currentRoute.startsWith('baa.wisuda.setup-prasyarat.')) {
        return 'baa.wisuda.setup-prasyarat.index';
    }

    return currentRoute;
};

const WisudaTabs = () => {
    return <Tabs active={getActiveTab()} tabs={tabs} />;
};

export default WisudaTabs;
