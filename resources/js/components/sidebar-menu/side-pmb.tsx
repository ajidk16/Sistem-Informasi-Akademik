import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem } from '@/components/ui/sidebar';
import { usePermissionsMap } from '@/utils/has-permissions';
import { Link } from '@inertiajs/react';
import { ChevronDown, FileUser } from 'lucide-react';
import { useTranslation } from 'react-i18next';

function isActiveMenu(href: string, url: string) {
    return url === href || url.startsWith(href + '/') || url.startsWith(href + '?');
}

type sidePmbProps = {
    url: string;
};

export function SidePmb({ url, openRole, setOpenRole }: sidePmbProps & { openRole: boolean; setOpenRole: (v: boolean) => void }) {
    const { t } = useTranslation();
    // Array konfigurasi menu role & permission
    const PmbMenus = [
        {
            key: 'Pembayaran Formulir',
            label: t('sidebar.pmb.pembayaran-formulir', 'Pembayaran Formulir'),
            path: '/dashboard/pmb/pembayaran-formulir',
            permission: 'pmb.pembayaran-formulir.index',
        },
        {
            key: 'Formulir PMB',
            label: t('sidebar.pmb.formulir-pmb', 'Formulir PMB'),
            path: '/dashboard/pmb/formulir-pmb',
            permission: 'pmb.formulir-pmb.index',
        },
    ];

    const allPermissions = PmbMenus.map((menu) => menu.permission);
    const permissionValues = usePermissionsMap(allPermissions);

    const hasAnyRolePermission = PmbMenus.some((menu) => permissionValues[menu.permission]);
    if (!hasAnyRolePermission) return null;

    return (
        <Collapsible open={openRole} onOpenChange={setOpenRole} className="group/collapsible">
            <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                        <FileUser className="mr-2" />
                        {t('sidebar.pmb.label', 'PMB')}
                        <ChevronDown className={`ml-auto transition-transform ${openRole ? 'rotate-180' : ''}`} size={18} />
                    </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                    <SidebarMenuSub>
                        {PmbMenus.map(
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
