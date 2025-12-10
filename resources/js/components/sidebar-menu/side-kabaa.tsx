import { BookOpen, ChevronDown } from "lucide-react";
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

type sideKaBaaProps = {
    url : string;
}

export function SideKaBaa({ url, openRole, setOpenRole } : sideKaBaaProps & { openRole: boolean, setOpenRole: (v: boolean) => void }) {
    const { t } = useTranslation();
    // Array konfigurasi menu role & permission
    const kaBaaMenus = [
        { key: 'Tahun Akademik', label: t('sidebar.kabaa.tahun_akademik'), path: '/dashboard/kabaa/tahun-akademik', permission: 'kabaa.tahun-akademik.index' },
        // { key: 'permission', label: t('sidebar.role_permission.permissions'), path: '/dashboard/authorization/permissions', permission: 'authorization.permissions.index' },
        // { key: 'user', label: t('sidebar.role_permission.users'), path: '/dashboard/authorization/users', permission: 'authorization.users.index' },
    ];

    // Ambil semua permission dari menu
    const allPermissions = kaBaaMenus.map(menu => menu.permission);
    const permissionValues = usePermissionsMap(allPermissions);
    // Cek jika ada minimal satu menu yang boleh diakses
    const hasAnyRolePermission = kaBaaMenus.some(menu => permissionValues[menu.permission]);
    if (!hasAnyRolePermission) return null;

    return (
        <Collapsible open={openRole} onOpenChange={setOpenRole} className="group/collapsible">
            <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                        <BookOpen className="mr-2" />
                        {t('sidebar.kabaa.label')}
                        <ChevronDown
                            className={`ml-auto transition-transform ${openRole ? "rotate-180" : ""}`}
                            size={18}
                        />
                    </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                    <SidebarMenuSub>
                        {kaBaaMenus.map(menu => (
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
