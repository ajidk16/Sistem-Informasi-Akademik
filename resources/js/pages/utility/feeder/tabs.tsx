import Tabs from '@/components/shared/tabs';

export const tabs = [
    { name: 'config', routes: ['utility.feeder.config.index'] },
    { name: 'referensi', routes: ['utility.feeder.referensi.index'] },
    { name: 'prodi', routes: ['utility.feeder.prodi.index'] },
    { name: 'kurikulum', routes: ['utility.feeder.kurikulum.index'] },
    { name: 'mahasiswa', routes: ['utility.feeder.mahasiswa.index'] },
    { name: 'nilai transfer', routes: ['utility.feeder.nilai-transfer.index'] },
    { name: 'kelas - krs', routes: ['utility.feeder.kelas-krs.index'] },
    { name: 'nilai', routes: ['utility.feeder.nilai.index'] },
    { name: 'transkrip', routes: ['utility.feeder.transkrip.index'] },
    { name: 'aktifitas kuliah', routes: ['utility.feeder.aktifitas-kuliah.index'] },
    { name: 'aktifitas mahasiswa', routes: ['utility.feeder.aktifitas-mahasiswa.index'] },
    { name: 'lulus / drop out', routes: ['utility.feeder.lulus-dropout.index'] },









];

const getActiveTab = () => {
    const currentRoute = route().current() || '';
    // Cek prefix untuk gelombang
    if (currentRoute.startsWith('utility.feeder.config.')) {
        return 'utility.feeder.config.index';
    }
    // Tambahkan pengecekan prefix lain jika perlu
    return currentRoute;
};

const FeederTabs = () => {
    return <Tabs active={getActiveTab()} tabs={tabs} />;
};

export default FeederTabs;
