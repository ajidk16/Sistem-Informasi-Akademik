import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem } from '@/components/ui/sidebar';
import { usePermissionsMap } from '@/utils/has-permissions';
import { Link } from '@inertiajs/react';
import { Building, ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';

function isActiveMenu(href: string, url: string) {
    if (href.includes('/setup-pmb/') && url.includes('/setup-pmb/')) {
        const identitasBasePath = '/dashboard/kapmb/setup-pmb';
        if (href.startsWith(identitasBasePath) && url.startsWith(identitasBasePath)) {
            return true;
        }
    }
    return url === href || url.startsWith(href + '/') || url.startsWith(href + '?');
}

type sideKaBaaProps = {
    url: string;
};

export function SideKaPmb({ url, openRole, setOpenRole }: sideKaBaaProps & { openRole: boolean; setOpenRole: (v: boolean) => void }) {
    const { t } = useTranslation();
    // Array konfigurasi menu role & permission
    const kaPmbMenus = [
        {
            key: 'Setup PMB',
            label: 'Setup PMB',
            path: '/dashboard/kapmb/setup-pmb/gelombang',
            permission: 'kapmb.setup-pmb.gelombang.index',
        },
        {
            key: 'Penentuan Kelulusan',
            label: 'Penentuan Kelulusan',
            path: '/dashboard/kapmb/penentuan-kelulusan',
            permission: 'kapmb.setup-pmb.penentuan-kelulusan.index',
        },
    ];

    const allPermissions = kaPmbMenus.map((menu) => menu.permission);
    const permissionValues = usePermissionsMap(allPermissions);

    const hasAnyRolePermission = kaPmbMenus.some((menu) => permissionValues[menu.permission]);
    if (!hasAnyRolePermission) return null;

    return (
        <Collapsible open={openRole} onOpenChange={setOpenRole} className="group/collapsible">
            <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                        <Building className="mr-2" />
                        {t('sidebar.kapmb.label', 'KaPMB')}
                        <ChevronDown className={`ml-auto transition-transform ${openRole ? 'rotate-180' : ''}`} size={18} />
                    </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                    <SidebarMenuSub>
                        {kaPmbMenus.map(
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
