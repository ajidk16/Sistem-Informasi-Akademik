import Tabs from '@/components/shared/tabs';

export const tabs = [
    { name: 'Jenis Aktivitas', routes: ['prodi.kegiatan-akademik.jenis-aktivitas.index'] },
    { name: 'Kegiatan', routes: ['prodi.kegiatan-akademik.kegiatan.index'] },
    { name: 'Setup Mata Uji', routes: ['prodi.kegiatan-akademik.setup-mata-uji.index'] },
    { name: 'Kelompok', routes: ['prodi.kegiatan-akademik.kelompok.index'] },
    { name: 'Presensi', routes: ['prodi.kegiatan-akademik.presensi.index'] },
    { name: 'Penilaian', routes: ['prodi.kegiatan-akademik.penilaian.index'] },
    { name: 'Sertifikat', routes: ['prodi.kegiatan-akademik.sertifikat.index'] },

];

const getActiveTab = () => {
    const currentRoute = route().current() || '';

    if (currentRoute.startsWith('prodi.kegiatan-akademik.kegiatan.')) {
        return 'prodi.kegiatan-akademik.kegiatan.index';
    }
    // Tambahkan pengecekan prefix lain jika perlu
    return currentRoute;
};

const KegiatanAkademikTabs = () => {
    return <Tabs active={getActiveTab()} tabs={tabs} />;
};

export default KegiatanAkademikTabs;
