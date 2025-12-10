import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem } from '@/components/ui/sidebar';
import { usePermissionsMap } from '@/utils/has-permissions';
import { Link } from '@inertiajs/react';
import {  ChevronDown, LaptopIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

function isActiveMenu(href: string, url: string) {
    if (href.includes('/feeder/') && url.includes('/feeder/')) {
        const identitasBasePath = '/dashboard/utility/feeder';
        if (href.startsWith(identitasBasePath) && url.startsWith(identitasBasePath)) {
            return true;
        }
    }
    return url === href || url.startsWith(href + '/') || url.startsWith(href + '?');
}

type sideUtilityProps = {
    url: string;
};

export function SideUtility({ url, openRole, setOpenRole }: sideUtilityProps & { openRole: boolean; setOpenRole: (v: boolean) => void }) {
    const { t } = useTranslation();
    // Array konfigurasi menu role & permission
    const utilityMenus = [
        {
            key: 'Feeder',
            label: 'Feeder',
            path: '/dashboard/utility/feeder/config',
            permission: 'utility.feeder.config.index',
        },

    ];

    const allPermissions = utilityMenus.map((menu) => menu.permission);
    const permissionValues = usePermissionsMap(allPermissions);

    const hasAnyRolePermission = utilityMenus.some((menu) => permissionValues[menu.permission]);
    if (!hasAnyRolePermission) return null;

    return (
        <Collapsible open={openRole} onOpenChange={setOpenRole} className="group/collapsible">
            <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                        <LaptopIcon className="mr-2" />
                        Utility
                        <ChevronDown className={`ml-auto transition-transform ${openRole ? 'rotate-180' : ''}`} size={18} />
                    </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                    <SidebarMenuSub>
                        {utilityMenus.map(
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
