import { Bookmark, ChevronDown } from 'lucide-react';
import {
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubItem,
    SidebarMenuSubButton,
} from "@/components/ui/sidebar";
import { Link } from "@inertiajs/react";
import { usePermissionsMap } from "@/utils/has-permissions";
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";
import { useTranslation } from 'react-i18next';

function isActiveMenu(href: string, url: string) {
  return url === href || url.startsWith(href + '/') || url.startsWith(href + '?');
}

type sideBaaProps = {
    url : string;
}

export function SideBaa({ url, openRole, setOpenRole } : sideBaaProps & { openRole: boolean, setOpenRole: (v: boolean) => void }) {
    const { t } = useTranslation();
    // Array konfigurasi menu role & permission
    const baaMenus = [
        { key: 'Mahasiswa Baru', label: t('sidebar.baa.mahasiswa-baru','Mahasiswa Baru'), path: '/dashboard/baa/mahasiswa-baru', permission: 'baa.mahasiswa-baru.index' },
        { key: 'Pembagian Kelas', label: t('sidebar.baa.pembagian-kelas','Pembagian Kelas'), path: '/dashboard/baa/pembagian-kelas', permission: 'baa.pembagian-kelas.index' },
        { key: 'Ijazah & Transkrip', label: t('sidebar.baa.ijazah-transkrip','Ijazah & Transkrip'), path: '/dashboard/baa/ijazah-transkrip', permission: 'baa.ijazah-transkrip.index' },
        { key: 'Pindah Internal', label: t('sidebar.baa.pindah-internal','Pindah Internal'), path: '/dashboard/baa/pindah-internal', permission: 'baa.pindah-internal.index' },
        { key: 'Hitung IPK', label: t('sidebar.baa.hitung-ipk','Hitung IPK'), path: '/dashboard/baa/hitung-ipk', permission: 'baa.hitung-ipk.index' },
        { key: 'Kartu Tanda Mahasiswa', label: t('sidebar.baa.kartu-tanda-mahasiswa','Kartu Tanda Mahasiswa'), path: '/dashboard/baa/kartu-tanda-mahasiswa', permission: 'baa.kartu-tanda-mahasiswa.index' },
        // { key: 'Proses Validasi Presensi', label: t('sidebar.baa.proses-validasi-presensi','Proses Validasi Presensi'), path: '/dashboard/baa/proses-validasi-presensi', permission: 'baa.proses-validasi-presensi.index' },
        { key: 'Status Keluar', label: t('sidebar.baa.status-keluar','Status Keluar'), path: '/dashboard/baa/status-keluar', permission: 'baa.status-keluar.index' },
        { key: 'Status Semester', label: t('sidebar.baa.status-semester','Status Semester'), path: '/dashboard/baa/status-semester', permission: 'baa.status-semester.index' },
        { key: 'Wisuda', label: t('sidebar.baa.wisuda','Wisuda'), path: '/dashboard/baa/wisuda/setup-wisuda', permission: 'baa.wisuda.setup-wisuda.index' },
        { key: 'Alumni', label: t('sidebar.baa.alumni','Alumni'), path: '/dashboard/baa/alumni', permission: 'baa.alumni.index' },


    ];

    // Ambil semua permission dari menu
    const allPermissions = baaMenus.map(menu => menu.permission);
    const permissionValues = usePermissionsMap(allPermissions);
    // Cek jika ada minimal satu menu yang boleh diakses
    const hasAnyRolePermission = baaMenus.some(menu => permissionValues[menu.permission]);
    if (!hasAnyRolePermission) return null;

    return (
        <Collapsible open={openRole} onOpenChange={setOpenRole} className="group/collapsible">
            <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                        <Bookmark className="mr-2" />
                        {t('sidebar.baa.label','BAA')}
                        <ChevronDown
                            className={`ml-auto transition-transform ${openRole ? "rotate-180" : ""}`}
                            size={18}
                        />
                    </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                    <SidebarMenuSub>
                        {baaMenus.map(menu => (
                            permissionValues[menu.permission] && (
                                <SidebarMenuSubItem
                                    key={menu.key}
                                    className={isActiveMenu(menu.path, url)
                                        ? 'bg-blue-300/30 text-white font-bold rounded-md border-l-4 border-white'
                                        : ''}
                                >
                                    <SidebarMenuSubButton asChild>
                                        <Link href={menu.path}>{menu.label}</Link>
                                    </SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                            )
                        ))}
                    </SidebarMenuSub>
                </CollapsibleContent>
            </SidebarMenuItem>
        </Collapsible>
    );
}
