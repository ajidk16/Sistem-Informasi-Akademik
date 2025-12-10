import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem } from '@/components/ui/sidebar';
import { usePermissionsMap } from '@/utils/has-permissions';
import { Link } from '@inertiajs/react';
import { IconUsers } from '@tabler/icons-react';
import { ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';

function isActiveMenu(href: string, url: string) {
    return url === href || url.startsWith(href + '/') || url.startsWith(href + '?');
}

type sideDosenProps = {
    url: string;
};

export function SideDosen({ url, openRole, setOpenRole }: sideDosenProps & { openRole: boolean; setOpenRole: (v: boolean) => void }) {
    const { t } = useTranslation();
    // Array konfigurasi menu role & permission
    const dosenMenus = [
        {
            key: 'Jadwal Mengajar',
            label: t('sidebar.dosen.jadwal_mengajar', 'Jadwal Mengajar'),
            path: '/dashboard/dosen/jadwal-mengajar',
            permission: 'dosen.jadwal-mengajar.index',
        },
        {
            key: 'Presensi Kegiatan Mengajar',
            label: t('sidebar.dosen.presensi_kegiatan_mengajar', 'Presensi Kegiatan Mengajar'),
            path: '/dashboard/dosen/presensi-kegiatan-mengajar',
            permission: 'dosen.presensi-kegiatan-mengajar.index',
        },
        {
            key: 'Penilaian',
            label: t('sidebar.dosen.penilaian', 'Penilaian'),
            path: '/dashboard/dosen/penilaian',
            permission: 'dosen.penilaian.index',
        },
    ];

    // Ambil semua permission dari menu
    const allPermissions = dosenMenus.map((menu) => menu.permission);
    const permissionValues = usePermissionsMap(allPermissions);
    // Cek jika ada minimal satu menu yang boleh diakses
    const hasAnyRolePermission = dosenMenus.some((menu) => permissionValues[menu.permission]);
    if (!hasAnyRolePermission) return null;

    return (
        <Collapsible open={openRole} onOpenChange={setOpenRole} className="group/collapsible">
            <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                        <IconUsers className="mr-2" />
                        {t('sidebar.dosen.label', 'Dosen')}
                        <ChevronDown className={`ml-auto transition-transform ${openRole ? 'rotate-180' : ''}`} size={18} />
                    </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                    <SidebarMenuSub>
                        {dosenMenus.map(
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
