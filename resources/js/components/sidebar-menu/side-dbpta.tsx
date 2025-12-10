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

export function SideDbpta({ url, openRole, setOpenRole }: sideDosenProps & { openRole: boolean; setOpenRole: (v: boolean) => void }) {
    const { t } = useTranslation();

    const dosenMenus = [
        {
            key: 'Manajemen',
            label: t('sidebar.dbpta.manajemen', 'Manajemen'),
            path: '/dashboard/dbpta/manajemen',
            permission: 'dbpta.manajemen.index',
        },
        {
            key: 'proposal',
            label: t('sidebar.dbpta.proposal', 'Proposal'),
            path: '/dashboard/dbpta/proposal',
            permission: 'dbpta.proposal.index',
        },
        {
            key: 'Bimbingan',
            label: t('sidebar.dbpta.bimbingan', 'Bimbingan'),
            path: '/dashboard/dbpta/bimbingan',
            permission: 'dbpta.bimbingan.index',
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
                        {t('sidebar.dosen.label', 'DBPTA')}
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
