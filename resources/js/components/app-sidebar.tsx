import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
} from '@/components/ui/sidebar';
import React,{ useEffect } from 'react';

import { SideMasterData } from '@/components/sidebar-menu/side-master-data';
import { SideRolePermission } from '@/components/sidebar-menu/side-role-permission';
// import { usePermissionsMap } from '@/utils/has-permissions';
import { Link, usePage } from '@inertiajs/react';
import { HomeIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import AppLogo from './app-logo';
import { SideBaa } from './sidebar-menu/side-baa';
import { SideBauk } from './sidebar-menu/side-bauk';
import { SideDosen } from './sidebar-menu/side-dosen';
import { SideKaBaa } from './sidebar-menu/side-kabaa';
import { SideKaPmb } from './sidebar-menu/side-kapmb';
import { SideMahasiswa } from './sidebar-menu/side-mahasiswa';
import { SidePmb } from './sidebar-menu/side-pmb';
import { SideProdi } from './sidebar-menu/side-prodi';
import { SideTataUsaha } from './sidebar-menu/side-tu';
import { SideDbpta } from './sidebar-menu/side-dbpta';
import { SideUtility } from '@/components/sidebar-menu/side-utility';

// Custom hook untuk auto open collapsible
function useAutoOpenCollapsible(url: string, prefix: string) {
    const isActive = url.startsWith(prefix);
    const [open, setOpen] = React.useState(isActive);
    React.useEffect(() => {
        setOpen(isActive);
    }, [url, isActive]);
    return [open, setOpen] as const;
}
function isActiveMenu(href: string, url: string) {
    return url === href;
    //   || url.startsWith(href + '/')
}
export function AppSidebar() {
    const { url } = usePage();
    const url_search =new URLSearchParams(window.location.search);
    const { t } = useTranslation();

    const [openRole, setOpenRole] = useAutoOpenCollapsible(url, '/dashboard/authorization');
    const [openMaster, setOpenMaster] = useAutoOpenCollapsible(url, '/dashboard/master-data');
    const [openKaBaa, setOpenKaBaa] = useAutoOpenCollapsible(url, '/dashboard/kabaa');
    const [openKaPMB, setOpenKaPMB] = useAutoOpenCollapsible(url, '/dashboard/kapmb');
    const [openPmb, setOpenPmb] = useAutoOpenCollapsible(url, '/dashboard/pmb');
    const [openBaa, setOpenBaa] = useAutoOpenCollapsible(url, '/dashboard/baa');
    const [openBauk, setOpenBauk] = useAutoOpenCollapsible(url, '/dashboard/bauk');
    const [openProdi, setOpenProdi] = useAutoOpenCollapsible(url, '/dashboard/prodi');
    const [openDosen, setOpenDosen] = useAutoOpenCollapsible(url, '/dashboard/dosen');
    const [openMahasiswa, setOpenMahasiswa] = useAutoOpenCollapsible(url, '/dashboard/mahasiswa');
    const [openTataUsaha, setOpenTataUsaha] = useAutoOpenCollapsible(url, '/dashboard/tu');
    const [openDbpta, setOpenDbpta] = useAutoOpenCollapsible(url, '/dashboard/dbpta');
    const [openUtility, setOpenUtility] = useAutoOpenCollapsible(url, '/dashboard/utility');

    useEffect(() => {
        if (url_search.toString() !== '') {
            localStorage.clear();
            url_search.forEach((value, key) => {
                localStorage.setItem(key, value);
            });
        }
    }, [url_search]);
    return (
        <Sidebar variant="sidebar">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <SidebarMenu>
                    <SidebarMenuItem
                        className={isActiveMenu('/dashboard', url) ? 'rounded-md border-l-4 border-white bg-blue-300/30 font-bold text-white' : ''}
                    >
                        <SidebarMenuButton asChild>
                            <Link href="/dashboard">
                                <HomeIcon className="mr-2" />
                                {t('sidebar.dashboard')}
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    {/* Role & Permission menu */}
                    <SideKaPmb url={url} openRole={openKaPMB} setOpenRole={setOpenKaPMB} />
                    <SidePmb url={url} openRole={openPmb} setOpenRole={setOpenPmb} />
                    <SideKaBaa url={url} openRole={openKaBaa} setOpenRole={setOpenKaBaa} />
                    <SideBaa url={url} openRole={openBaa} setOpenRole={setOpenBaa} />
                    <SideBauk url={url} openRole={openBauk} setOpenRole={setOpenBauk} />
                    <SideProdi url={url} openRole={openProdi} setOpenRole={setOpenProdi} />
                    <SideDosen url={url} openRole={openDosen} setOpenRole={setOpenDosen} />
                    <SideMahasiswa url={url} openRole={openMahasiswa} setOpenRole={setOpenMahasiswa} />
                    <SideTataUsaha url={url} openRole={openTataUsaha} setOpenRole={setOpenTataUsaha} />
                    <SideDbpta url={url} openRole={openDbpta} setOpenRole={setOpenDbpta} />
                    {/* <div className="my-1 border-b border-white/20 bg-transparent" /> */}
                    <SideRolePermission url={url} openRole={openRole} setOpenRole={setOpenRole} />
                    {/* <div className="my-1 border-b border-white/20 bg-transparent" /> */}
                    <SideMasterData url={url} openRole={openMaster} setOpenRole={setOpenMaster} />
                    <SideUtility url={url} openRole={openUtility} setOpenRole={setOpenUtility}/>
                </SidebarMenu>
            </SidebarContent>
            <SidebarFooter className="mt-auto">
                <NavUser />
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
    );
}
