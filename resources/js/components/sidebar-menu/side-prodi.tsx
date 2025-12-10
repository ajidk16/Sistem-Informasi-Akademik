import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem } from '@/components/ui/sidebar';
import { usePermissionsMap } from '@/utils/has-permissions';
import { Link } from '@inertiajs/react';
import { ChevronDown, GraduationCap } from 'lucide-react';
import { useTranslation } from 'react-i18next';

function isActiveMenu(href: string, url: string) {
    if (href.includes('/kegiatan-akademik/') && url.includes('/kegiatan-akademik/')) {
        const identitasBasePath = '/dashboard/prodi/kegiatan-akademik';
        if (href.startsWith(identitasBasePath) && url.startsWith(identitasBasePath)) {
            return true;
        }
    }

    if (href.includes('/aktivitas-mahasiswa/') && url.includes('/aktivitas-mahasiswa/')) {
        const identitasBasePath = '/dashboard/prodi/aktivitas-mahasiswa';
        if (href.startsWith(identitasBasePath) && url.startsWith(identitasBasePath)) {
            return true;
        }
    }

    if (href.includes('/penjadwalan/') && url.includes('/penjadwalan/')) {
        const identitasBasePath = '/dashboard/prodi/penjadwalan';
        if (href.startsWith(identitasBasePath) && url.startsWith(identitasBasePath)) {
            return true;
        }
    }

    if (href.includes('/cetak-kartu/') && url.includes('/cetak-kartu/')) {
        const identitasBasePath = '/dashboard/prodi/cetak-kartu';
        if (href.startsWith(identitasBasePath) && url.startsWith(identitasBasePath)) {
            return true;
        }
    }

    return url === href || url.startsWith(href + '/') || url.startsWith(href + '?');
}

type sideProdiProps = {
    url: string;
};

export function SideProdi({ url, openRole, setOpenRole }: sideProdiProps & { openRole: boolean; setOpenRole: (v: boolean) => void }) {
    const { t } = useTranslation();
    // Array konfigurasi menu role & permission
    const prodiMenus = [
        { key: 'Beasiswa', label: t('sidebar.prodi.beasiswa', 'Beasiswa'), path: '/dashboard/prodi/beasiswa', permission: 'prodi.beasiswa.index' },
        {
            key: 'Kegiatan Akademik',
            label: t('sidebar.prodi.kegiatan_akademik', 'Kegiatan Akademik'),
            path: '/dashboard/prodi/kegiatan-akademik/kegiatan',
            permission: 'prodi.kegiatan-akademik.kegiatan.index',
        },
        {
            key: 'Mahasiswa Pindahan',
            label: t('sidebar.prodi.konversi_mahasiswa_pindahan', 'Mahasiswa Pindahan'),
            path: '/dashboard/prodi/mahasiswa-pindahan',
            permission: 'prodi.mahasiswa-pindahan.index',
        },
        {
            key: 'Dosen Penasehat',
            label: t('sidebar.prodi.dosen_penasehat', 'Dosen Penasehat'),
            path: '/dashboard/prodi/dosen-penasehat',
            permission: 'prodi.dosen-penasehat.index',
        },
        {
            key: 'Aktivitas Mahasiswa',
            label: t('sidebar.prodi.aktivitas_mahasiswa', 'Aktivitas Mahasiswa'),
            path: '/dashboard/prodi/aktivitas-mahasiswa',
            permission: 'prodi.aktivitas-mahasiswa.index',
        },
        {
            key: 'Jadwal Kuliah',
            label: t('sidebar.prodi.jadwal_kuliah', 'Jadwal Kuliah'),
            path: '/dashboard/prodi/jadwal-kuliah',
            permission: 'prodi.jadwal-kuliah.index',
        },
        {
            key: 'Penjadwalan UTS & UAS',
            label: t('sidebar.prodi.jadwal_ujian', 'Penjadwalan UTS & UAS'),
            path: '/dashboard/prodi/penjadwalan/uts',
            permission: 'prodi.penjadwalan.uts.index',
        },
        {
            key: 'Cetak Kartu',
            label: t('sidebar.prodi.cetak_kartu', 'Cetak Kartu'),
            path: '/dashboard/prodi/cetak-kartu/uts',
            permission: 'prodi.cetak-kartu.uts.index',
        },
        {
            key: 'KRS Mahasiswa',
            label: t('sidebar.prodi.krs_mahasiswa', 'KRS Mahasiswa'),
            path: '/dashboard/prodi/krs-mahasiswa',
            permission: 'prodi.krs-mahasiswa.index',
        },
        {
            key: 'Presensi Mengajar Dosen',
            label: t('sidebar.prodi.presensi_mengajar_dosen', 'Presensi Mengajar Dosen'),
            path: '/dashboard/prodi/presensi-mengajar-dosen',
            permission: 'prodi.presensi-mengajar-dosen.index',
        },
        // {
        //     key: 'Kuliah Pengenalan Lapangan',
        //     label: t('sidebar.prodi.kuliah_pengenalan_lapangan', 'Kuliah Pengenalan Lapangan'),
        //     path: '/dashboard/prodi/kuliah-pengenalan-lapangan',
        //     permission: 'prodi.kuliah-pengenalan-lapangan.index',
        // },
        {
            key: 'Remedial',
            label: t('sidebar.prodi.remedial', 'Remedial'),
            path: '/dashboard/prodi/remedial',
            permission: 'prodi.remedial.index',
        },
        {
            key: 'Penilaian',
            label: t('sidebar.prodi.penilaian', 'Penilaian'),
            path: '/dashboard/prodi/penilaian',
            permission: 'prodi.penilaian.index',
        },
    ];

    // Ambil semua permission dari menu
    const allPermissions = prodiMenus.map((menu) => menu.permission);
    const permissionValues = usePermissionsMap(allPermissions);
    // Cek jika ada minimal satu menu yang boleh diakses
    const hasAnyRolePermission = prodiMenus.some((menu) => permissionValues[menu.permission]);
    if (!hasAnyRolePermission) return null;

    return (
        <Collapsible open={openRole} onOpenChange={setOpenRole} className="group/collapsible">
            <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                        <GraduationCap className="mr-2" />
                        {t('sidebar.prodi.label', 'Prodi')}
                        <ChevronDown className={`ml-auto transition-transform ${openRole ? 'rotate-180' : ''}`} size={18} />
                    </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                    <SidebarMenuSub>
                        {prodiMenus.map(
                            (menu) =>
                                permissionValues[menu.permission] && (
                                    <SidebarMenuSubItem
                                        key={menu.key}
                                        className={
                                            isActiveMenu(menu.path, url)
                                                ? 'rounded-md border-l-4 border-white bg-blue-300/30 font-bold text-white'
                                                : ''
                                        }
                                    >
                                        <SidebarMenuSubButton asChild>
                                            <Link href={menu.path}>{menu.label}</Link>
                                        </SidebarMenuSubButton>
                                    </SidebarMenuSubItem>
                                ),
                        )}
                    </SidebarMenuSub>
                </CollapsibleContent>
            </SidebarMenuItem>
        </Collapsible>
    );
}
