import { ChevronDown, UserCog } from "lucide-react";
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
import React, { useState } from 'react';

function isActiveMenu(href: string, url: string) {
  return url === href || url.startsWith(href + '/') || url.startsWith(href + '?');
}

type sideRolePermissionProps = {
    url : string;
}

export function SideRolePermission({ url, openRole, setOpenRole } : sideRolePermissionProps & { openRole: boolean, setOpenRole: (v: boolean) => void }) {
    const { t } = useTranslation();
    const [openRfid, setOpenRfid] = useState(false);
    // Array konfigurasi menu role & permission
    const rolePermissionMenus = [
        { key: 'role', label: t('sidebar.role_permission.roles'), path: '/dashboard/authorization/roles', permission: 'authorization.roles.index' },
        { key: 'permission', label: t('sidebar.role_permission.permissions'), path: '/dashboard/authorization/permissions', permission: 'authorization.permissions.index' },
        { key: 'user', label: t('sidebar.role_permission.users'), path: '/dashboard/authorization/users', permission: 'authorization.users.index' },
        { key: 'locale', label: t('sidebar.role_permission.locales',"Locales"), path: '/dashboard/authorization/locales', permission: 'authorization.roles.index' },
         { key: 'Activity Log', label: t('sidebar.role_permission.locales',"Activity Log"), path: '/dashboard/authorization/activity-log', permission: 'authorization.activity-log.index' },
    ];

    // Contoh menu bertingkat 3: Master Data -> Referensi -> Negara
    const rfidMenus = React.useMemo(
        () => [
            {
                key: 'Rfid Device',
                label: "Rfid Device",
                path: '/dashboard/authorization/rfid/device',
                permission: 'authorization.rfid.device.index',
            },
            {
                key: 'Rfid Log',
                label: 'Rfid Log',
                path: '/dashboard/authorization/rfid/logs',
                permission: 'authorization.rfid.log.index',
            },

        ],
        [t],
    );

    // Ambil semua permission dari menu
    const allPermissions = rolePermissionMenus.map(menu => menu.permission);
    const permissionValues = usePermissionsMap(allPermissions);
    const rfidPermissionsArr = rfidMenus.map((menu) => menu.permission);
    // Cek jika ada minimal satu menu yang boleh diakses
    const rfidPermissions = usePermissionsMap(rfidPermissionsArr);
    const hasAnyRolePermission = rolePermissionMenus.some(menu => permissionValues[menu.permission]);
    const hasAnyRfidPermission = rfidMenus.some((menu) => rfidPermissions[menu.permission]);

    React.useEffect(() => {
        // Buka Referensi jika url cocok dengan salah satu referensiMenus
        const isReferensiActive = rfidMenus.some((menu) => url.startsWith(menu.path));
        setOpenRfid(isReferensiActive);
    }, [url, rfidMenus]);
    if (!hasAnyRolePermission) return null;
    return (
        <Collapsible open={openRole} onOpenChange={setOpenRole} className="group/collapsible">
            <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                        <UserCog className="mr-2" />
                        {t('sidebar.role_permission.label')}
                        <ChevronDown
                            className={`ml-auto transition-transform ${openRole ? "rotate-180" : ""}`}
                            size={18}
                        />
                    </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                    <SidebarMenuSub>
                        {rolePermissionMenus.map(menu => (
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
                        {/* Referensi Submenu */}
                        {hasAnyRfidPermission && (
                            <SidebarMenuSubItem className="pl-2 font-semibold">
                                <Collapsible open={openRfid} onOpenChange={setOpenRfid}>
                                    <CollapsibleTrigger asChild>
                                        <SidebarMenuButton>
                                            RFID
                                            <ChevronDown className={`ml-auto transition-transform ${openRfid ? 'rotate-180' : ''}`} size={16} />
                                        </SidebarMenuButton>
                                    </CollapsibleTrigger>
                                    <CollapsibleContent>
                                        <SidebarMenuSub>
                                            {rfidMenus.map(
                                                (menu) =>
                                                    rfidPermissions[menu.permission] && (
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
                                </Collapsible>
                            </SidebarMenuSubItem>
                        )}
                    </SidebarMenuSub>
                </CollapsibleContent>
            </SidebarMenuItem>
        </Collapsible>
    );
}
