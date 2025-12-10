import Tabs from '@/components/shared/tabs';

export const tabs = [
    { name: 'aktivitas', routes: ['prodi.aktivitas-mahasiswa.index'] },
    { name: 'peserta', routes: ['prodi.aktivitas-mahasiswa.peserta.index'] },
    { name: 'pembimbing', routes: ['prodi.aktivitas-mahasiswa.pembimbing.index'] },
    { name: 'penguji', routes: ['prodi.aktivitas-mahasiswa.penguji.index'] },
    { name: 'konversi aktivitas', routes: ['prodi.aktivitas-mahasiswa.konversi-aktivitas.index'] },
];
//  prodi.aktivitas-mahasiswa.prestasi.index
// prodi.aktivitas-mahasiswa.peserta.index

const getActiveTab = () => {
    const currentRoute = route().current() || '';
    // Cek prefix untuk gelombang
    // if (currentRoute.startsWith('kapmb.setup-pmb.gelombang.')) {
    //     return 'prodi.aktivitas-mahasiswa.aktivitas.index';
    // }
    // Tambahkan pengecekan prefix lain jika perlu
    return currentRoute;
};

const AktivitasTabs = () => {
    return <Tabs active={getActiveTab()} tabs={tabs} />;
};

export default AktivitasTabs;
