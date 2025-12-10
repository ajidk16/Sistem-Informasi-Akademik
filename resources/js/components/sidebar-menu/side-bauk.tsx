import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem } from '@/components/ui/sidebar';
import { usePermissionsMap } from '@/utils/has-permissions';
import { Link } from '@inertiajs/react';
import { ChevronDown, DollarSign } from 'lucide-react';
import { useTranslation } from 'react-i18next';

function isActiveMenu(href: string, url: string) {
    return url === href || url.startsWith(href + '/') || url.startsWith(href + '?');
}

type sideBaukProps = {
    url: string;
};

export function SideBauk({ url, openRole, setOpenRole }: sideBaukProps & { openRole: boolean; setOpenRole: (v: boolean) => void }) {
    const { t } = useTranslation();
    // Array konfigurasi menu role & permission
    const baaMenus = [
        // { key: 'Proses Bipot', label: t('sidebar.bauk.proses-bipot', 'Proses Bipot'), path: '#', permission: 'kabaa.tahun-akademik.index' },
        { key: 'Her, Reg, & Pembayaran', label: t('sidebar.bauk.her-reg-pembayaran', 'Her, Reg, & Pembayaran'), path: '/dashboard/bauk/her-reg-pembayaran', permission: 'bauk.her-reg-pembayaran.index' },
        { key: 'Laporan Keuangan', label: t('sidebar.bauk.laporan-keuangan', 'Laporan Keuangan'), path: '/dashboard/bauk/laporan-keuangan', permission: 'bauk.laporan-keuangan.index' },
        // { key: 'user', label: t('sidebar.role_permission.users'), path: '/dashboard/authorization/users', permission: 'authorization.users.index' },
    ];

    // Ambil semua permission dari menu
    const allPermissions = baaMenus.map((menu) => menu.permission);
    const permissionValues = usePermissionsMap(allPermissions);
    // Cek jika ada minimal satu menu yang boleh diakses
    const hasAnyRolePermission = baaMenus.some((menu) => permissionValues[menu.permission]);
    if (!hasAnyRolePermission) return null;

    return (
        <Collapsible open={openRole} onOpenChange={setOpenRole} className="group/collapsible">
            <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                        <DollarSign className="mr-2" />
                        {t('sidebar.bauk.label', 'BAUK')}
                        <ChevronDown className={`ml-auto transition-transform ${openRole ? 'rotate-180' : ''}`} size={18} />
                    </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                    <SidebarMenuSub>
                        {baaMenus.map(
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
